const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { exec } = require('child_process');

const User = require('./models/User');
const Registration = require('./models/Registration');
const Certificate = require('./models/Certificate');
const Verification = require('./models/Verification');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoURI = process.env.MONGODB_URI;
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => {
    console.error(`MongoDB connection error:`, err.message);
  });

// Email Transporter Factory
const createTransporter = async () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  } else {
    // Zero Error Fallback: Ethereal Fake SMTP
    const testAccount = await nodemailer.createTestAccount();
    return nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }
};

// Helper: generate OTP, save to user, send email, return otp for dev mode
const generateAndSendOtp = async (user, email) => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = otp;
  user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 mins
  await user.save();

  const transporter = await createTransporter();
  const info = await transporter.sendMail({
    from: '"CustomIQ Customs" <noreply@customiq.com>',
    to: email,
    subject: "Your CustomIQ Verification Code",
    text: `Your OTP for login is: ${otp}`,
    html: `<div style="font-family:sans-serif;padding:20px;background:#0b091a;color:#fff;border-radius:12px;">
            <h2 style="color:#8b5cf6;">CustomIQ Verification</h2>
            <p style="color:#ccc;">Your one-time verification code is:</p>
            <div style="font-size:28px;font-weight:bold;letter-spacing:6px;color:#fff;margin:16px 0;">${otp}</div>
            <p style="color:#888;">This code will expire in 5 minutes.</p>
           </div>`
  });

  console.log(`[Backend] OTP generated for ${email}: ${otp}`);
  
  // Log the Ethereal URL if using fallback
  if (!process.env.EMAIL_USER) {
    const previewUrl = nodemailer.getTestMessageUrl(info);
    console.log("Email Preview URL: %s", previewUrl);
    if (previewUrl) {
      exec(`open "${previewUrl}"`, (err) => {
        if (err) console.error("Failed to open email preview in browser:", err);
      });
    }
    // Send a real email to their inbox via FormSubmit API
    try {
      fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: "CustomIQ Security Verification Code",
          "One-Time Password (OTP)": otp,
          "Details": `Enter this code to verify your customs authority profile. Code: ${otp}. It will expire in 5 minutes.`
        })
      }).then(() => console.log(`[FormSubmit] Successfully queued real email to ${email}`));
    } catch (fErr) {
      console.error("FormSubmit delivery failed:", fErr);
    }
  }

  return { otp, isDevMode: !process.env.EMAIL_USER };
};

// Register - simplified (name, email, password only)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, password, role } = req.body;
    const email = req.body.email.toLowerCase();
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists with this email.' });
    }

    if (!password) {
      return res.status(400).json({ message: 'Password is required.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({ 
      name, 
      email, 
      password: hashedPassword,
      role: role || 'Authority' 
    });
    await user.save();
    res.status(201).json({ message: 'Registration successful! You can now log in.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error during registration' });
  }
});

// Login - verifies password, then sends OTP to email for two-factor auth
app.post('/api/auth/login', async (req, res) => {
  try {
    const password = req.body.password;
    const email = req.body.email.toLowerCase();
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not registered. Please register first.' });
    }

    if (!user.password) {
      return res.status(400).json({ message: 'Account setup incomplete. Please re-register.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password.' });
    }

    // Password correct → send OTP to email for two-factor verification
    const { otp, isDevMode } = await generateAndSendOtp(user, email);

    res.json({ 
      message: 'Password verified. OTP sent to your email.',
      otpRequired: true,
      otp: isDevMode ? otp : undefined
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error during login' });
  }
});

// Standalone OTP login (send OTP without password)
app.post('/api/auth/login-otp', async (req, res) => {
  try {
    const email = req.body.email.toLowerCase();
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not registered. Please register first.' });
    }

    const { otp, isDevMode } = await generateAndSendOtp(user, email);

    res.json({ 
      message: 'OTP sent successfully',
      otp: isDevMode ? otp : undefined
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error while sending OTP' });
  }
});

// Verify OTP (final step for both login flows)
app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { otp } = req.body;
    const email = req.body.email.toLowerCase();
    const user = await User.findOne({ email });
    
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (user.otp !== otp) return res.status(400).json({ message: 'Invalid OTP Code' });
    if (user.otpExpires < Date.now()) return res.status(400).json({ message: 'OTP has expired' });

    user.otp = null;
    user.otpExpires = null;
    await user.save();

    res.json({ 
      message: 'Login successful', 
      user: { name: user.name, email: user.email, role: user.role } 
    });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// --- Dynamic API Routes for Data Models ---

// Save Registration
app.post('/api/registrations', async (req, res) => {
  try {
    const newRegistration = new Registration(req.body);
    await newRegistration.save();
    res.status(201).json({ message: 'Registration saved successfully', data: newRegistration });
  } catch (err) {
    res.status(500).json({ message: 'Error saving registration', error: err.message });
  }
});

// Get Registrations
app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find();
    res.status(200).json(registrations);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching registrations', error: err.message });
  }
});

// Save Certificate
app.post('/api/certificates', async (req, res) => {
  try {
    const newCertificate = new Certificate(req.body);
    await newCertificate.save();
    res.status(201).json({ message: 'Certificate saved successfully', data: newCertificate });
  } catch (err) {
    res.status(500).json({ message: 'Error saving certificate', error: err.message });
  }
});

// Get Certificates
app.get('/api/certificates', async (req, res) => {
  try {
    const certificates = await Certificate.find();
    res.status(200).json(certificates);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching certificates', error: err.message });
  }
});

// Save Verification
app.post('/api/verifications', async (req, res) => {
  try {
    const newVerification = new Verification(req.body);
    await newVerification.save();
    res.status(201).json({ message: 'Verification saved successfully', data: newVerification });
  } catch (err) {
    res.status(500).json({ message: 'Error saving verification', error: err.message });
  }
});

// Get Verifications
app.get('/api/verifications', async (req, res) => {
  try {
    const verifications = await Verification.find();
    res.status(200).json(verifications);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching verifications', error: err.message });
  }
});

// Save general form data
app.post('/api/forms', async (req, res) => {
  try {
    // Determine target collection based on type, or default to a generic model
    res.status(201).json({ message: 'Form data received' });
  } catch (err) {
    res.status(500).json({ message: 'Error processing form', error: err.message });
  }
});

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
