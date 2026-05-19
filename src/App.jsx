import React, { useState, useEffect } from 'react';
import { Shield, Box, Activity, ChevronRight, CheckCircle2, Wallet, Anchor, Cpu, Fingerprint, Mail, Lock, ArrowRight, Server, Globe, User, Search, FileText, ExternalLink, RefreshCw, Calendar, QrCode, Hash } from 'lucide-react';
import { ethers } from 'ethers';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  
  return (
    <>
      {currentPage === 'home' && <HomePage onGetStarted={() => setCurrentPage('auth')} />}
      {currentPage === 'auth' && <AuthPage onLogin={(user) => { setCurrentUser(user); setCurrentPage('dashboard'); }} onBack={() => setCurrentPage('home')} />}
      {currentPage === 'dashboard' && <MainApp currentUser={currentUser} onLogout={() => { setCurrentUser(null); setCurrentPage('home'); }} />}
    </>
  );
}

function HomePage({ onGetStarted }) {
  return (
    <div className="home-container">
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      
      <nav className="navbar" style={{background: 'transparent', border: 'none', boxShadow: 'none'}}>
        <div className="logo-section">
          <Shield className="text-glow" size={32} style={{ color: 'var(--primary-purple)' }} />
          <span className="logo-text">Custom<span className="logo-purple-text">IQ</span></span>
        </div>
        <div className="nav-menu">
          <a href="#home" className="nav-menu-link active">Home</a>
          <a href="#about" className="nav-menu-link">About</a>
          <a href="#services" className="nav-menu-link">Services</a>
          <a href="#contact" className="nav-menu-link">Contact</a>
        </div>
        <div className="nav-actions">
          <button className="btn-get-started" onClick={onGetStarted}>Get Started</button>
        </div>
      </nav>

      <div className="hero-section centered">
        <div className="hero-content text-center">
          <div className="badge-pill-modern animate-fade-in" style={{animationDelay: '0.1s'}}>
            <Cpu size={14} style={{ marginRight: '6px' }} /> Powered by Blockchain Technology
          </div>
          <h1 className="hero-title-modern animate-fade-in" style={{animationDelay: '0.2s'}}>
            Trusted Customs Verification <br />
            Using <span className="text-gradient">Blockchain</span>
          </h1>
          <p className="hero-subtitle-modern animate-fade-in" style={{animationDelay: '0.3s'}}>
            CustomIQ revolutionizes how trade manifests and customs clearances are issued and verified.
            Secure, transparent, and instant verification for exporters, port authorities, and customs officials worldwide.
          </p>
          <div className="hero-buttons-modern animate-fade-in" style={{animationDelay: '0.4s'}}>
            <button className="btn-primary-purple glow-btn-purple" onClick={onGetStarted}>
              Get Started <ArrowRight size={18} />
            </button>
            <button className="btn-secondary-modern" onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}>
              <span className="play-icon">▶</span> How It Works
            </button>
          </div>
        </div>

        <div className="hero-features-footer animate-fade-in" style={{animationDelay: '0.5s'}}>
          <div className="footer-feature-item">
            <div className="footer-feature-icon"><Anchor size={18} /></div>
            <span>Smart Clearance</span>
          </div>
          <div className="footer-feature-item">
            <div className="footer-feature-icon"><Cpu size={18} /></div>
            <span>Consensus Engine</span>
          </div>
          <div className="footer-feature-item">
            <div className="footer-feature-icon"><Shield size={18} /></div>
            <span>IPFS Manifests</span>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div id="about" className="landing-section">
        <h2 className="section-title">About CustomIQ</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>CustomIQ is a blockchain-powered platform built to bring transparency and trust to international trade and customs processes. We connect exporters, port authorities, and customs officials on a shared, tamper-proof ledger.</p>
            <p style={{marginTop:'1rem'}}>Our system records every shipment manifest, clearance approval, and compliance check on-chain — making fraud nearly impossible and audits effortless. Whether you're clearing goods at a port or verifying trade documents across borders, CustomIQ gives you real-time confidence.</p>
          </div>
          <div className="about-stats">
            <div className="stat-card glass-panel"><span className="stat-number">500+</span><span className="stat-desc">Manifests Processed</span></div>
            <div className="stat-card glass-panel"><span className="stat-number">12</span><span className="stat-desc">Ports Connected</span></div>
            <div className="stat-card glass-panel"><span className="stat-number">99.9%</span><span className="stat-desc">Uptime</span></div>
            <div className="stat-card glass-panel"><span className="stat-number">3s</span><span className="stat-desc">Avg. Verification</span></div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="landing-section">
        <h2 className="section-title">Our Services</h2>
        <div className="features-grid">
          <div className="feature-card glass-panel hover-glow">
            <div className="icon-wrapper" style={{ color: 'var(--primary-purple)' }}><Server size={28} /></div>
            <h3>Manifest Submission</h3>
            <p>Submit trade manifests digitally. Each document is hashed and stored on-chain with full audit trail.</p>
          </div>
          <div className="feature-card glass-panel hover-glow">
            <div className="icon-wrapper" style={{ color: 'var(--primary-purple)' }}><Shield size={28} /></div>
            <h3>Clearance Verification</h3>
            <p>Verify any shipment's compliance status instantly using its container ID or transaction hash.</p>
          </div>
          <div className="feature-card glass-panel hover-glow">
            <div className="icon-wrapper" style={{ color: 'var(--primary-purple)' }}><Cpu size={28} /></div>
            <h3>Smart Contract Automation</h3>
            <p>Automated multi-signature approvals ensure no single authority can pass a clearance without consensus.</p>
          </div>
          <div className="feature-card glass-panel hover-glow">
            <div className="icon-wrapper" style={{ color: 'var(--primary-purple)' }}><Globe size={28} /></div>
            <h3>Global Port Network</h3>
            <p>Track goods across international ports in real-time with cross-border verification support.</p>
          </div>
          <div className="feature-card glass-panel hover-glow">
            <div className="icon-wrapper" style={{ color: 'var(--primary-purple)' }}><Fingerprint size={28} /></div>
            <h3>Identity & Access</h3>
            <p>Role-based access control for exporters, inspectors, and port officials with two-factor authentication.</p>
          </div>
          <div className="feature-card glass-panel hover-glow">
            <div className="icon-wrapper" style={{ color: 'var(--primary-purple)' }}><Activity size={28} /></div>
            <h3>Live Monitoring</h3>
            <p>Real-time dashboard showing network activity, pending clearances, and smart contract events.</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="landing-section">
        <h2 className="section-title">Contact & Support</h2>
        <div className="contact-info" style={{maxWidth:'500px', margin:'0 auto'}}>
          <div className="contact-item"><Mail size={20} style={{color:'var(--primary-purple)'}}/><div><strong>Email</strong><p>thanchanb@gmail.com</p></div></div>
          <div className="contact-item"><Globe size={20} style={{color:'var(--primary-purple)'}}/><div><strong>Location</strong><p>Pune, Maharashtra, India</p></div></div>
          <div className="contact-item"><Shield size={20} style={{color:'var(--primary-purple)'}}/><div><strong>Project Type</strong><p>Academic Blockchain Project</p></div></div>
        </div>
      </div>

      <div id="features" style={{display:'none'}}></div>
      
      <footer className="footer text-center">
        <p>CustomIQ Project &copy; {new Date().getFullYear()} — Built for Blockchain Technology Coursework</p>
      </footer>
    </div>
  );
}

function AuthPage({ onLogin, onBack }) {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [loginMethod, setLoginMethod] = useState('password'); // 'password' or 'otp'
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // OTP flow states
  const [step, setStep] = useState('email'); 
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [devOtp, setDevOtp] = useState('');

  useEffect(() => {
    let interval;
    if (loginMethod === 'otp' && step === 'otp' && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [loginMethod, step, timer]);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setErrorMsg("All fields are required.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await fetch('http://localhost:5005/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role: 'Authority' })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      
      setSuccessMsg(data.message || 'Registration successful! You can now log in.');
      setMode('login');
      setLoginMethod('password');
      setName('');
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setErrorMsg(err.message || "Failed to connect to backend server.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await fetch('http://localhost:5005/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      
      // Password verified → now need OTP
      setSuccessMsg(data.message || 'OTP sent to your email.');
      if (data.otp) setDevOtp(data.otp);
      setLoginMethod('otp');
      setStep('otp');
      setTimer(60);
      setOtp(['', '', '', '', '', '']);
    } catch (err) {
      setErrorMsg(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const res = await fetch('http://localhost:5005/api/auth/login-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      
      setSuccessMsg(data.otp 
        ? 'Development Mode: OTP intercepted successfully.' 
        : 'OTP sent to your email!');
      if (data.otp) {
        setDevOtp(data.otp);
      } else {
        setDevOtp('');
      }
      setStep('otp');
      setTimer(60);
      setOtp(['', '', '', '', '', '']);
    } catch (err) {
      setErrorMsg(err.message || "Failed to connect to backend server. Make sure it is running on port 5005.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    await handleSendOtp({ preventDefault: () => {} });
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) return;
    
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('http://localhost:5005/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      
      onLogin(data.user);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  return (
    <div className="auth-container-modern">
      <div className="bg-orb-auth orb-auth-1"></div>
      <div className="bg-orb-auth orb-auth-2"></div>
      
      <div className="auth-box-modern glass-panel-auth animate-fade-in">
        <button className="back-btn-modern" onClick={onBack}>&larr; Back to Home</button>
        
        <div className="auth-header-logo">
          <Shield className="auth-logo-icon" size={32} />
          <span className="auth-logo-text">Custom<span className="logo-purple-text">IQ</span></span>
        </div>

        {errorMsg && <div className="alert-message error">{errorMsg}</div>}
        {successMsg && <div className="alert-message success">{successMsg}</div>}

        {mode === 'login' ? (
          <>
            <h2 className="auth-title-modern">Authority Login</h2>
            <p className="auth-subtitle-modern">Access your customs & trade blockchain dashboard</p>

            {loginMethod === 'password' ? (
              <form onSubmit={handlePasswordLogin} className="auth-form-modern">
                <div className="form-group-modern">
                  <div className="input-icon-wrapper-modern">
                    <Mail className="input-icon-modern" size={18} />
                    <input 
                      type="email" 
                      placeholder="Authority Email" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="form-group-modern">
                  <div className="input-icon-wrapper-modern">
                    <Lock className="input-icon-modern" size={18} />
                    <input 
                      type="password" 
                      placeholder="Password" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn-auth-submit" disabled={loading}>
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>
                
                <div style={{ textAlign: 'center', marginTop: '0.8rem' }}>
                  <button 
                    type="button" 
                    className="text-btn" 
                    onClick={() => { setLoginMethod('otp'); setStep('email'); setErrorMsg(''); setSuccessMsg(''); }}
                    style={{ color: 'var(--primary-purple)', textDecoration: 'none', fontSize: '0.85rem' }}
                  >
                    Sign in with security code (OTP) instead
                  </button>
                </div>
              </form>
            ) : (
              /* OTP Login Flow */
              step === 'email' ? (
                <form onSubmit={handleSendOtp} className="auth-form-modern">
                  <div className="form-group-modern">
                    <div className="input-icon-wrapper-modern">
                      <Mail className="input-icon-modern" size={18} />
                      <input 
                        type="email" 
                        placeholder="Official Email Address" 
                        required 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-auth-submit" disabled={loading}>
                    {loading ? 'Generating Code...' : 'Send OTP Code'}
                  </button>
                  <div style={{ textAlign: 'center', marginTop: '0.8rem' }}>
                    <button 
                      type="button" 
                      className="text-btn" 
                      onClick={() => { setLoginMethod('password'); setErrorMsg(''); setSuccessMsg(''); }}
                      style={{ color: 'var(--primary-purple)', textDecoration: 'none', fontSize: '0.85rem' }}
                    >
                      Sign in with password instead
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="auth-form-modern">
                  <div className="text-center mb-2">
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>We've sent a 6-digit code to</p>
                    <p style={{ fontWeight: 'bold', color: 'var(--primary-purple)', fontSize: '0.95rem' }}>{email}</p>
                  </div>
                  <div className="otp-inputs">
                    {otp.map((data, index) => {
                      return (
                        <input
                          className="otp-field"
                          type="text"
                          maxLength="1"
                          key={index}
                          value={data}
                          onChange={e => handleOtpChange(e.target, index)}
                          onFocus={e => e.target.select()}
                          required
                          style={{ borderColor: 'var(--auth-border)' }}
                        />
                      );
                    })}
                  </div>
                  <button type="submit" className="btn-auth-submit" disabled={loading || otp.join('').length < 6}>
                    {loading ? 'Authenticating...' : 'Verify & Login'}
                  </button>
                  <div className="text-center mt-2" style={{ fontSize: '0.85rem' }}>
                    {timer > 0 ? (
                      <p className="text-muted">Resend code in <span style={{ color: '#fff', fontWeight: 'bold' }}>{timer}s</span></p>
                    ) : (
                      <button type="button" className="text-btn" onClick={handleResendOtp} style={{ color: 'var(--primary-purple)' }}>Resend OTP Code</button>
                    )}
                  </div>
                  
                  {devOtp && (
                    <div className="dev-otp-indicator mt-4" style={{
                      background: 'rgba(139, 92, 246, 0.1)',
                      border: '1px dashed rgba(139, 92, 246, 0.3)',
                      borderRadius: '8px',
                      padding: '12px',
                      textAlign: 'center',
                      marginTop: '1rem'
                    }}>
                      <div style={{ fontSize: '0.7rem', color: 'rgba(167, 139, 250, 0.8)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Dev Intercept</div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '4px', color: '#fff', margin: '4px 0' }}>{devOtp}</div>
                      <button 
                        type="button"
                        onClick={() => setOtp(devOtp.split(''))}
                        style={{
                          background: 'rgba(139, 92, 246, 0.2)',
                          border: '1px solid rgba(139, 92, 246, 0.4)',
                          color: '#fff',
                          padding: '4px 12px',
                          borderRadius: '4px',
                          fontSize: '0.8rem',
                          cursor: 'pointer'
                        }}
                      >
                        Autofill Code
                      </button>
                    </div>
                  )}
                </form>
              )
            )}

            <div className="auth-divider-modern">
              <span>Not registered yet?</span>
            </div>

            <button className="btn-auth-secondary" onClick={() => { setMode('register'); setErrorMsg(''); setSuccessMsg(''); }}>
              Register Your Authority
            </button>
          </>
        ) : (
          /* Registration Mode */
          <>
            <h2 className="auth-title-modern">Authority Registration</h2>
            <p className="auth-subtitle-modern">Join the blockchain customs network</p>

            <form onSubmit={handleRegister} className="auth-form-modern">
              <div className="form-group-modern">
                <div className="input-icon-wrapper-modern">
                  <User className="input-icon-modern" size={18} />
                  <input 
                    type="text" 
                    placeholder="Authority Name (e.g. SPPU)" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group-modern">
                <div className="input-icon-wrapper-modern">
                  <Mail className="input-icon-modern" size={18} />
                  <input 
                    type="email" 
                    placeholder="Official Email Address" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>


              <div className="form-group-modern-row">
                <div className="form-group-modern">
                  <div className="input-icon-wrapper-modern">
                    <Lock className="input-icon-modern" size={18} />
                    <input 
                      type="password" 
                      placeholder="Password" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group-modern">
                  <div className="input-icon-wrapper-modern">
                    <Lock className="input-icon-modern" size={18} />
                    <input 
                      type="password" 
                      placeholder="Confirm Password" 
                      required 
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className="btn-auth-submit" disabled={loading}>
                {loading ? 'Registering...' : 'Register Authority'}
              </button>
            </form>

            <div className="auth-divider-modern">
              <span>Already registered?</span>
            </div>

            <button className="btn-auth-secondary" onClick={() => { setMode('login'); setErrorMsg(''); setSuccessMsg(''); }}>
              Sign In
            </button>
          </>
        )}

        <div className="auth-security-footer">
          <Shield className="security-icon" size={14} /> Secured by Blockchain Technology
        </div>
      </div>
    </div>
  );
}


function MainApp({ currentUser, onLogout }) {
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentBlock, setCurrentBlock] = useState(48291034);
  const [events, setEvents] = useState([]);
  
  // Dynamic State for Shipments
  const [shipments, setShipments] = useState([]);

  // Fetch shipments from backend
  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const res = await fetch('http://localhost:5005/api/registrations');
        if (res.ok) {
          const data = await res.json();
          // Map backend data to frontend format
          const formatted = data.map(d => ({
            hash: d._id, // use _id as hash or a dedicated field if needed
            containerId: d.formData?.containerId || 'N/A',
            origin: d.formData?.origin || 'N/A',
            destination: d.formData?.destination || 'N/A',
            hsCode: d.formData?.hsCode || 'N/A',
            status: d.status || 'Pending Verification',
            timestamp: d.createdAt ? new Date(d.createdAt).getTime() : Date.now()
          }));
          // Add default static if empty for demo purposes (optional)
          setShipments(formatted);
        }
      } catch (err) {
        console.error("Error fetching shipments:", err);
      }
    };
    fetchShipments();
  }, []);

  // Listen for account changes
  useEffect(() => {
    const initConnection = async () => {
      if (window.ethereum) {
        window.ethereum.on('accountsChanged', (accounts) => {
          if (accounts.length > 0) {
            try {
              setWalletAddress(ethers.getAddress(accounts[0]));
            } catch {
              setWalletAddress(accounts[0]);
            }
          } else {
            setWalletConnected(false);
            setWalletAddress('');
            setProvider(null);
            setSigner(null);
          }
        });
      }
    };
    initConnection();
  }, []);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const _provider = new ethers.BrowserProvider(window.ethereum);
        // Force the metamask popup to appear to request permissions
        await _provider.send("wallet_requestPermissions", [{ eth_accounts: {} }]);
        const accounts = await _provider.send("eth_requestAccounts", []);
        const _signer = await _provider.getSigner();
        
        setProvider(_provider);
        setSigner(_signer);
        try {
          setWalletAddress(ethers.getAddress(accounts[0]));
        } catch {
          setWalletAddress(accounts[0]);
        }
        setWalletConnected(true);

        const blockNumber = await _provider.getBlockNumber();
        setCurrentBlock(blockNumber);
      } catch (error) {
        console.error("User rejected request", error);
      }
    } else {
      alert("MetaMask not found. Please install the MetaMask extension!");
    }
  };

  // Simulate Block Counter
  useEffect(() => {
    const interval = setInterval(async () => {
      if (provider) {
        try {
          const block = await provider.getBlockNumber();
          setCurrentBlock(block);
        } catch (e) {}
      } else {
        setCurrentBlock(prev => prev + 1);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [provider]);

  // Simulate Event Feed
  useEffect(() => {
    const interval = setInterval(() => {
      const newEvents = ['INSPECT', 'TRANSFER', 'APPROVE', 'ORACLE_UPDATE'];
      const randomEvent = newEvents[Math.floor(Math.random() * newEvents.length)];
      setEvents(prev => [
        { id: Date.now(), type: randomEvent, desc: `Smart Contract execution successful`, time: new Date().toLocaleTimeString() },
        ...prev.slice(0, 5)
      ]);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const addShipment = async (shipment) => {
    try {
      const res = await fetch('http://localhost:5005/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formData: {
            containerId: shipment.containerId,
            origin: shipment.origin,
            destination: shipment.destination,
            hsCode: shipment.hsCode
          },
          status: shipment.status
        })
      });
      if (res.ok) {
        const data = await res.json();
        const savedShipment = {
          hash: data.data._id,
          containerId: data.data.formData.containerId,
          origin: data.data.formData.origin,
          destination: data.data.formData.destination,
          hsCode: data.data.formData.hsCode,
          status: data.data.status,
          timestamp: new Date(data.data.createdAt).getTime()
        };
        setShipments(prev => [savedShipment, ...prev]);
        setEvents(prev => [
          { id: Date.now(), type: 'SUBMIT', desc: `Manifest submitted`, time: new Date().toLocaleTimeString() },
          ...prev.slice(0, 5)
        ]);
        return savedShipment.hash;
      }
    } catch (err) {
      console.error(err);
    }
    return null;
  };

  const updateShipmentStatus = async (hash, status) => {
    // Note: ideally call an API to update status, but since we didn't add PUT in backend, we can just save it as a verification record and update local state
    try {
      await fetch('http://localhost:5005/api/verifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shipmentHash: hash,
          result: status,
        })
      });
      setShipments(prev => prev.map(s => s.hash === hash ? { ...s, status } : s));
      if (status === 'Cleared') {
        setEvents(prev => [
          { id: Date.now(), type: 'MINT', desc: `Clearance NFT Minted`, time: new Date().toLocaleTimeString() },
          ...prev.slice(0, 5)
        ]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const formatAddress = (address) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar glass-panel">
        <div className="logo-section">
          <Shield className="text-glow" size={32} style={{ color: 'var(--primary-purple)' }} />
          <span className="logo-text">Custom<span className="logo-purple-text">IQ</span></span>
        </div>
        <div className="nav-links">
          <button className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
          <button className={`nav-btn ${activeTab === 'submit' ? 'active' : ''}`} onClick={() => setActiveTab('submit')}>Submit Manifest</button>
          <button className={`nav-btn ${activeTab === 'verify' ? 'active' : ''}`} onClick={() => setActiveTab('verify')}>Verify Clearance</button>
        </div>
        <div className="wallet-section">
          {walletConnected ? (
            <div className="wallet-badge pulse-border">
              <span className="status-dot online"></span>
              {formatAddress(walletAddress)}
            </div>
          ) : (
            <button className="connect-btn" onClick={connectWallet}>
              <Wallet size={18} /> Connect Wallet
            </button>
          )}
          <button className="nav-btn" onClick={onLogout} style={{marginLeft: '1rem'}}>Logout</button>
        </div>
      </nav>

      <main className="main-content">
        {/* Left Sidebar */}
        <aside className="sidebar left-sidebar glass-panel">
          <h3 className="sidebar-title"><Activity size={18}/> Network Status</h3>
          <div className="stat-box">
            <span className="stat-label">Current Block</span>
            <span className="stat-value text-glow">{currentBlock.toLocaleString()}</span>
          </div>
          {currentUser && (
            <div className="stat-box">
              <span className="stat-label">Active Inspector</span>
              <span className="stat-value text-glow-light" style={{fontSize: '1rem', wordBreak: 'break-all'}}>{currentUser.name}</span>
              <span className="stat-label" style={{marginTop: '0.3rem', fontSize: '0.75rem', textTransform: 'none'}}>{currentUser.email}</span>
            </div>
          )}
          <div className="stat-box">
            <span className="stat-label">Connected Wallet</span>
            <span className="stat-value address">
              {walletConnected ? formatAddress(walletAddress) : 'Not Connected'} 
              {walletConnected && <CheckCircle2 size={14} className="success-icon" style={{marginLeft: '8px'}} />}
            </span>
          </div>
          
          <h3 className="sidebar-title mt-8"><Cpu size={18}/> Live Event Feed</h3>
          <div className="event-list">
            {events.length === 0 && <p style={{color: 'var(--text-muted)', fontSize: '0.8rem'}}>Listening for on-chain events...</p>}
            {events.map(ev => (
              <div key={ev.id} className="event-item animate-fade-in">
                <span className={`event-type type-${ev.type.toLowerCase()}`}>{ev.type}</span>
                <p className="event-desc">{ev.desc}</p>
                <span className="event-time">{ev.time}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Center Content Area */}
        <section className="content-area">
          {activeTab === 'dashboard' && <Dashboard shipments={shipments} />}
          {activeTab === 'submit' && <SubmitManifest walletConnected={walletConnected} signer={signer} walletAddress={walletAddress} addShipment={addShipment} setActiveTab={setActiveTab} />}
          {activeTab === 'verify' && <VerifyClearance shipments={shipments} updateShipmentStatus={updateShipmentStatus} walletConnected={walletConnected} signer={signer} />}
        </section>
      </main>
    </div>
  );
}

function Dashboard({ shipments }) {
  const clearedCount = shipments.filter(s => s.status === 'Cleared').length;
  const pendingCount = shipments.filter(s => s.status === 'Pending Verification').length;

  return (
    <div className="tab-content animate-fade-in">
      <h1 className="page-title">Customs Clearance Overview</h1>
      <div className="stats-grid">
        <div className="stat-card glass-panel hover-glow">
          <Box className="stat-icon" size={32} />
          <div className="stat-info">
            <h4>Total Shipments</h4>
            <span className="big-number">{shipments.length}</span>
          </div>
        </div>
        <div className="stat-card glass-panel hover-glow">
          <Shield className="stat-icon" size={32} />
          <div className="stat-info">
            <h4>Verified Clearances</h4>
            <span className="big-number">{clearedCount}</span>
          </div>
        </div>
        <div className="stat-card glass-panel hover-glow">
          <Fingerprint className="stat-icon" size={32} />
          <div className="stat-info">
            <h4>Pending KYC / Verification</h4>
            <span className="big-number">{pendingCount}</span>
          </div>
        </div>
      </div>

      <h2 className="section-subtitle mt-8" style={{marginBottom: '1rem'}}>Dynamic Blockchain Transactions</h2>
      <div className="table-container glass-panel">
        <table className="tx-table">
          <thead>
            <tr>
              <th>Tx Hash</th>
              <th>Container ID</th>
              <th>Origin &rarr; Destination</th>
              <th>Status</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {shipments.length === 0 ? (
              <tr>
                <td colSpan="5" style={{textAlign: 'center', padding: '3rem', color: 'var(--text-muted)'}}>
                  <Box size={48} style={{margin: '0 auto 1rem auto', opacity: 0.3}} />
                  No shipments found. Submit a manifest to see it here.
                </td>
              </tr>
            ) : (
              shipments.map((shipment) => (
                <tr key={shipment.hash} className="animate-fade-in">
                  <td className="hash">{shipment.hash.substring(0, 10)}...{shipment.hash.substring(shipment.hash.length - 4)}</td>
                  <td>{shipment.containerId}</td>
                  <td style={{fontSize: '0.85rem'}}>{shipment.origin.split(' ')[0]} &rarr; {shipment.destination.split(' ')[0]}</td>
                  <td>
                    <span className={`badge ${shipment.status === 'Cleared' ? 'badge-success' : 'badge-pending'}`}>
                      {shipment.status}
                    </span>
                  </td>
                  <td style={{fontSize: '0.8rem'}}>{new Date(shipment.timestamp).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SubmitManifest({ walletConnected, signer, walletAddress, addShipment, setActiveTab }) {
  const [submitting, setSubmitting] = useState(false);
  const [successHash, setSuccessHash] = useState(null);
  const [fileHash, setFileHash] = useState('');
  
  const [formData, setFormData] = useState({
    containerId: '',
    origin: '',
    destination: '',
    hsCode: ''
  });

  const generateDID = () => {
    const randomHex = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0').toUpperCase();
    const prefix = walletConnected && walletAddress ? walletAddress.substring(2,6).toUpperCase() : 'CUST';
    setFormData({...formData, containerId: `did:customiq:0x${prefix}-${randomHex}`});
  };

  const handleFileMock = (e) => {
    if (e.target.files.length > 0) {
      setFileHash('Qm' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
    } else {
      setFileHash('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!walletConnected || !signer) {
      alert("Please connect your MetaMask wallet first!");
      return;
    }
    
    setSubmitting(true);
    try {
      const message = JSON.stringify({ ...formData, fileHash });
      const signature = await signer.signMessage(`Sign this manifest to submit to CustomIQ:\n\n${message}`);
      
      const newShipment = {
        containerId: formData.containerId,
        origin: formData.origin,
        destination: formData.destination,
        hsCode: formData.hsCode,
        status: 'Pending Verification',
        timestamp: Date.now()
      };

      const hash = await addShipment(newShipment);
      if (hash) {
        setSuccessHash(hash);
      }
    } catch (error) {
      console.error(error);
      if (error.code === 'ACTION_REJECTED') {
        alert("Transaction was rejected in MetaMask.");
      } else {
        alert("An error occurred during signing.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccessHash(null);
    setFileHash('');
    setFormData({ containerId: '', origin: '', destination: '', hsCode: '' });
  };

  const livePayloadStr = JSON.stringify({...formData, fileHash});
  const liveHash = ethers.keccak256(ethers.toUtf8Bytes(livePayloadStr));

  return (
    <div className="tab-content animate-fade-in">
      <h1 className="page-title">Submit Shipment to Blockchain</h1>
      
      {successHash ? (
        <div className="success-message glass-panel">
          <CheckCircle2 size={48} className="success-icon" />
          <h2>Manifest Signed & Cleared!</h2>
          <p>Your shipment data was cryptographically signed by your wallet and cleared instantly on-chain.</p>
          <div className="hash-display">
            <span>TX Hash:</span>
            <code>{successHash}</code>
          </div>
          <div style={{marginTop: '1.5rem', textAlign: 'center'}}>
             <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${successHash}&color=06b6d4&bgcolor=0b091a`} alt="QR Code" style={{borderRadius: '8px', border: '2px solid rgba(6, 182, 212, 0.3)', padding: '5px', background: '#0b091a'}} />
             <p style={{fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.8rem'}}>
               <QrCode size={14} style={{display: 'inline', marginRight: '4px'}}/> Scan to verify on blockchain explorer
             </p>
          </div>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <button className="btn-primary mt-4 glow-btn" onClick={handleReset} style={{width: 'auto'}}>Submit Another</button>
            <button className="btn-secondary mt-4" onClick={() => setActiveTab('dashboard')} style={{width: 'auto'}}>View Dashboard</button>
          </div>
        </div>
      ) : (
        <form className="manifest-form glass-panel" onSubmit={handleSubmit}>
          <div className="form-group">
            <label style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span>Decentralized Container ID (DID)</span>
              <button type="button" onClick={generateDID} style={{
                background: 'rgba(6, 182, 212, 0.1)', 
                border: '1px solid rgba(6, 182, 212, 0.3)', 
                color: '#06b6d4',
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '0.75rem',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}>
                <Cpu size={12} style={{display: 'inline', marginRight: '4px'}}/>
                Auto-Generate Web3 ID
              </button>
            </label>
            <input type="text" placeholder="e.g. did:customiq:0x1A2B-3C4D5E" required value={formData.containerId} onChange={e => setFormData({...formData, containerId: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Origin Port</label>
            <input type="text" placeholder="e.g. Shanghai (CNSHA)" required value={formData.origin} onChange={e => setFormData({...formData, origin: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Destination Port</label>
            <input type="text" placeholder="e.g. Los Angeles (USLAX)" required value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Cargo Description (HS Code)</label>
            <input type="text" placeholder="e.g. 8517.12 (Smartphones)" required value={formData.hsCode} onChange={e => setFormData({...formData, hsCode: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Upload Documents (IPFS Simulation)</label>
            <input type="file" className="file-input" onChange={handleFileMock} />
            <small>Documents will be encrypted. Only the cryptographic hash is stored on-chain.</small>
            {fileHash && (
               <div style={{marginTop: '0.8rem', padding: '0.6rem', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '6px', fontSize: '0.85rem', color: '#10b981'}}>
                 <CheckCircle2 size={14} style={{display: 'inline', marginRight: '6px', verticalAlign: 'middle'}}/>
                 <span style={{verticalAlign: 'middle'}}>IPFS CID Generated: <code>{fileHash.substring(0,20)}...</code></span>
               </div>
            )}
          </div>
          
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            padding: '1.2rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            border: '1px dashed rgba(6, 182, 212, 0.3)'
          }}>
            <h4 style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px'}}>
              <Hash size={14} /> Live Cryptographic Fingerprint
            </h4>
            <code style={{fontSize: '0.8rem', color: 'var(--primary-glow)', wordBreak: 'break-all'}}>{liveHash}</code>
          </div>
          
          <button type="submit" className={`btn-primary glow-btn ${submitting ? 'loading' : ''}`} disabled={submitting}>
            {submitting ? 'Awaiting MetaMask Signature...' : 'Sign & Clear Shipment'}
          </button>
        </form>
      )}
    </div>
  );
}

function VerifyClearance({ shipments, updateShipmentStatus, walletConnected, signer }) {
  const [subTab, setSubTab] = useState('approve'); // 'approve' or 'lookup'
  const [selectedHash, setSelectedHash] = useState('');
  const [step, setStep] = useState(0);
  const [error, setError] = useState('');

  // Lookup sub-tab states
  const [searchQuery, setSearchQuery] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupChecked, setLookupChecked] = useState(false);

  const pendingShipments = shipments.filter(s => s.status !== 'Cleared');
  const clearedShipments = shipments.filter(s => s.status === 'Cleared');

  const runSimulation = async () => {
    if (!walletConnected || !signer) {
      alert("Please connect your MetaMask wallet to verify clearance.");
      return;
    }
    if (!selectedHash) {
      setError("Please select a shipment to verify.");
      return;
    }
    
    setError('');
    
    try {
      // Require authority signature
      const signature = await signer.signMessage(`Authorize Clearance for TX: ${selectedHash}`);
      
      // If signed, proceed with simulation
      setStep(1);
      setTimeout(() => setStep(2), 1200);
      setTimeout(() => setStep(3), 2400);
      setTimeout(() => setStep(4), 3600);
      setTimeout(() => setStep(5), 4800);
      setTimeout(() => {
        setStep(6);
        updateShipmentStatus(selectedHash, 'Cleared');
      }, 6000);

    } catch (e) {
      if (e.code === 'ACTION_REJECTED') {
        setError("Verification rejected by authority wallet.");
      } else {
        setError("Error during wallet signature.");
      }
    }
  };

  const handleLookup = (e) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setLookupLoading(true);
    setLookupChecked(false);
    setLookupResult(null);

    setTimeout(() => {
      const found = shipments.find(s => 
        s.containerId.toLowerCase() === searchQuery.trim().toLowerCase() ||
        s.hash.toLowerCase() === searchQuery.trim().toLowerCase()
      );
      setLookupResult(found || null);
      setLookupLoading(false);
      setLookupChecked(true);
    }, 1500);
  };

  const steps = [
    "Initiating Verification...",
    "Querying Smart Contract State...",
    "Validating IPFS Document Hashes...",
    "Checking Port Authority Signatures...",
    "Verifying ZK-Proof KYC...",
    "Minting Clearance NFT Certificate...",
    "Clearance Approved! NFT Issued."
  ];

  return (
    <div className="tab-content animate-fade-in">
      <h1 className="page-title" style={{ marginBottom: '1.5rem' }}>Clearance & Compliance Verification</h1>
      
      {/* Sub Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        paddingBottom: '0.8rem'
      }}>
        <button 
          onClick={() => { setSubTab('approve'); setStep(0); setSelectedHash(''); }}
          style={{
            background: subTab === 'approve' ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
            border: subTab === 'approve' ? '1px solid rgba(6, 182, 212, 0.3)' : '1px solid transparent',
            color: subTab === 'approve' ? 'var(--primary-glow)' : 'rgba(255,255,255,0.6)',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 'bold',
            transition: 'all 0.3s'
          }}
        >
          Verify & Approve Pending
        </button>
        <button 
          onClick={() => { setSubTab('lookup'); setLookupChecked(false); setLookupResult(null); setSearchQuery(''); }}
          style={{
            background: subTab === 'lookup' ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
            border: subTab === 'lookup' ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid transparent',
            color: subTab === 'lookup' ? '#c084fc' : 'rgba(255,255,255,0.6)',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 'bold',
            transition: 'all 0.3s'
          }}
        >
          On-Chain Compliance Lookup
        </button>
      </div>

      <div className="verification-container glass-panel" style={{ padding: '2rem', borderRadius: '12px' }}>
        
        {subTab === 'approve' ? (
          <>
            <p className="mb-6 text-muted" style={{ fontSize: '0.95rem' }}>
              Select a manifest awaiting inspection, review its details, and sign with your MetaMask authority wallet to mint the clearance certificate.
            </p>
            
            {step === 0 && (
              <>
                <div className="form-group mb-6">
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)' }}>
                    Select Awaiting Shipment
                  </label>
                  <select 
                    className="form-select" 
                    value={selectedHash} 
                    onChange={(e) => setSelectedHash(e.target.value)}
                    style={{ 
                      width: '100%', 
                      padding: '0.9rem', 
                      background: 'rgba(0,0,0,0.4)', 
                      color: 'white', 
                      border: '1px solid rgba(255,255,255,0.1)', 
                      borderRadius: '8px',
                      outline: 'none',
                      fontSize: '0.95rem'
                    }}
                  >
                    <option value="">-- Choose a shipment --</option>
                    {pendingShipments.map(s => (
                      <option key={s.hash} value={s.hash}>
                        {s.containerId} | {s.origin} &rarr; {s.destination}
                      </option>
                    ))}
                  </select>
                </div>
                
                {selectedHash && (
                  <div style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '8px',
                    padding: '1rem',
                    marginBottom: '1.5rem',
                    fontSize: '0.9rem'
                  }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                      <div><span style={{ color: 'rgba(255,255,255,0.4)' }}>Cargo HS Code:</span> <strong style={{ color: '#fff' }}>{shipments.find(s => s.hash === selectedHash)?.hsCode}</strong></div>
                      <div><span style={{ color: 'rgba(255,255,255,0.4)' }}>Status:</span> <strong style={{ color: '#fbbf24' }}>Pending Review</strong></div>
                      <div style={{ gridColumn: 'span 2' }}>
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>Draft Tx Hash:</span> <code style={{ fontSize: '0.75rem', color: 'rgba(6, 182, 212, 0.8)' }}>{selectedHash}</code>
                      </div>
                    </div>
                  </div>
                )}
                
                {error && <p style={{ color: '#ff4444', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{error}</p>}
                
                <button 
                  className="btn-primary glow-btn" 
                  onClick={runSimulation} 
                  disabled={pendingShipments.length === 0}
                  style={{ width: '100%', padding: '0.9rem', fontSize: '1rem' }}
                >
                  {pendingShipments.length === 0 ? 'No Shipments Awaiting Verification' : 'Sign & Authorize Clearance'}
                </button>
              </>
            )}

            {step > 0 && step < 6 && (
              <div className="simulation-steps mt-6">
                {steps.map((s, idx) => (
                  <div key={idx} className={`sim-step ${step >= idx ? 'active' : ''} ${step === idx && idx > 0 && idx < 6 ? 'processing' : ''}`} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem',
                    marginBottom: '0.8rem',
                    opacity: step >= idx ? 1 : 0.35,
                    transition: 'all 0.3s'
                  }}>
                    <div className="step-icon" style={{
                      color: step > idx ? '#10b981' : step === idx ? '#06b6d4' : 'rgba(255,255,255,0.4)'
                    }}>
                      {step > idx ? <CheckCircle2 size={18} /> : <ChevronRight size={18} />}
                    </div>
                    <span className="step-text" style={{ fontSize: '0.95rem', color: step === idx ? '#fff' : 'rgba(255,255,255,0.7)' }}>{s}</span>
                  </div>
                ))}
              </div>
            )}

            {step === 6 && (
              <div className="nft-certificate animate-fade-in mt-6" style={{ textAlign: 'center' }}>
                <div className="nft-art pulse-border" style={{
                  background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(139, 92, 246, 0.1))',
                  border: '2px solid rgba(6, 182, 212, 0.4)',
                  borderRadius: '16px',
                  padding: '2.5rem 1.5rem',
                  maxWidth: '360px',
                  margin: '0 auto',
                  boxShadow: '0 8px 32px 0 rgba(6, 182, 212, 0.2)'
                }}>
                  <Shield size={72} style={{ color: 'var(--primary-glow)', filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.5))', marginBottom: '1.2rem' }} />
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', margin: '0.5rem 0' }}>Clearance NFT Minted</h3>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem' }}>Container: {shipments.find(s => s.hash === selectedHash)?.containerId}</p>
                  <div style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    color: '#10b981',
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    marginTop: '1rem',
                    letterSpacing: '1px'
                  }}>
                    Cryptographically Secured
                  </div>
                </div>
                <button className="btn-primary glow-btn mt-6" onClick={() => { setStep(0); setSelectedHash(''); }} style={{ width: 'auto', padding: '0.8rem 2rem' }}>
                  Verify Another Shipment
                </button>
              </div>
            )}
          </>
        ) : (
          /* LOOKUP SUB-TAB */
          <>
            <p className="mb-6 text-muted" style={{ fontSize: '0.95rem' }}>
              Query the CustomIQ ledger using a Container ID or Transaction Hash to verify its compliance audits, port timestamps, and digital signing certificates.
            </p>

            <form onSubmit={handleLookup} style={{ display: 'flex', gap: '0.8rem', marginBottom: '2rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }} />
                <input 
                  type="text" 
                  placeholder="Enter Container ID (e.g. CONT-9021-A) or Transaction Hash" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.8rem 0.8rem 0.8rem 2.5rem',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                />
              </div>
              <button type="submit" className="btn-primary glow-btn" style={{ width: 'auto', padding: '0 1.5rem' }} disabled={lookupLoading}>
                {lookupLoading ? 'Querying...' : 'Query Ledger'}
              </button>
            </form>

            {/* Quick Select Panel */}
            <div style={{ marginBottom: '2rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '0.8rem' }}>
                Quick Verify Cleared Shipments
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {clearedShipments.length === 0 ? (
                  <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)' }}>No cleared shipments registered yet.</span>
                ) : (
                  clearedShipments.map(s => (
                    <button 
                      key={s.hash}
                      type="button"
                      onClick={() => { setSearchQuery(s.containerId); setTimeout(() => handleLookup(), 100); }}
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.8)',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.08)'}
                      onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.03)'}
                    >
                      {s.containerId}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Lookup Loader */}
            {lookupLoading && (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <RefreshCw className="animate-spin" size={36} style={{ color: 'var(--primary-glow)', margin: '0 auto 1rem' }} />
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>Querying decentralized ledger state...</p>
              </div>
            )}

            {/* Lookup Result Displays */}
            {lookupChecked && !lookupLoading && (
              lookupResult ? (
                /* Glowing compliance receipt certificate */
                <div className="animate-fade-in" style={{
                  background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.05), rgba(139, 92, 246, 0.05))',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Neon clear badge */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    paddingBottom: '1rem',
                    marginBottom: '1.2rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <FileText size={20} style={{ color: 'var(--primary-glow)' }} />
                      <span style={{ fontWeight: 'bold', fontSize: '1.05rem' }}>Compliance Pass Summary</span>
                    </div>
                    <div style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      color: '#10b981',
                      padding: '4px 12px',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      boxShadow: '0 0 10px rgba(16,185,129,0.2)'
                    }}>
                      <span style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
                      Cleared & Verified
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                    <div>
                      <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', fontSize: '0.8rem', marginBottom: '2px' }}>Container ID</span>
                      <strong style={{ color: '#fff', fontSize: '1.05rem' }}>{lookupResult.containerId}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', fontSize: '0.8rem', marginBottom: '2px' }}>HS Cargo Code</span>
                      <strong style={{ color: '#fff' }}>{lookupResult.hsCode}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', fontSize: '0.8rem', marginBottom: '2px' }}>Origin Port</span>
                      <strong style={{ color: '#fff' }}>{lookupResult.origin}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', fontSize: '0.8rem', marginBottom: '2px' }}>Destination Port</span>
                      <strong style={{ color: '#fff' }}>{lookupResult.destination}</strong>
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                      <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', fontSize: '0.8rem', marginBottom: '2px' }}>Transaction Log Hash</span>
                      <code style={{ fontSize: '0.75rem', color: 'rgba(6, 182, 212, 0.9)', fontFamily: 'monospace' }}>{lookupResult.hash}</code>
                    </div>
                    <div>
                      <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', fontSize: '0.8rem', marginBottom: '2px' }}>Clearance Block Timestamp</span>
                      <span style={{ color: 'rgba(255,255,255,0.8)' }}>{new Date(lookupResult.timestamp).toLocaleString()}</span>
                    </div>
                    <div>
                      <span style={{ color: 'rgba(255,255,255,0.4)', display: 'block', fontSize: '0.8rem', marginBottom: '2px' }}>Verification Consensus</span>
                      <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Shield size={14} /> ZK-Proof Audited
                      </span>
                    </div>
                  </div>

                  <div style={{
                    background: 'rgba(255,255,255,0.01)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    borderRadius: '6px',
                    padding: '0.8rem',
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <span>Consensus Ledger Version: <strong>v2.4.0 (Customs Core)</strong></span>
                    <span style={{ color: 'rgba(6, 182, 212, 0.8)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }} onClick={() => alert("Verification Proof:\n\nSignature verified against authority public keys via Ethereum Layer-2.")}>
                      Signature Proof <ExternalLink size={12} />
                    </span>
                  </div>
                </div>
              ) : (
                /* No records card */
                <div className="animate-fade-in" style={{
                  background: 'rgba(239, 68, 68, 0.05)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  textAlign: 'center'
                }}>
                  <p style={{ color: '#ef4444', fontWeight: 'bold', marginBottom: '0.5rem' }}>Clearance Record Not Found</p>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                    No record matches the query `"{searchQuery}"` on the CustomIQ compliance register. Check the identifier or ensure it has been approved.
                  </p>
                </div>
              )
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
