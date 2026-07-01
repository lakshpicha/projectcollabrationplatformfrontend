import React, { useState } from 'react';
import axios from "axios";
import {
  Mail, Lock, User, Phone, Eye, EyeOff,
  Globe, GitFork, ArrowLeft, CheckCircle, AlertCircle, Rocket
} from 'lucide-react';
import './Auth.css';

// ── Password strength calculator ──
const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: '', color: '' };
  let score = 0;
  if (password.length >= 8)                                          score++;
  if (/[A-Z]/.test(password))                                        score++;
  if (/[0-9]/.test(password))                                        score++;
  if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password))        score++;
  const levels = [
    { label: 'Too short', color: '#e8e4da' },
    { label: 'Weak',      color: '#ef4444' },
    { label: 'Fair',      color: '#f59e0b' },
    { label: 'Good',      color: '#3b82f6' },
    { label: 'Strong',    color: '#22c55e' },
  ];
  return { score, ...levels[score] };
};

// ── Password rules ──
const passwordRules = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'One number',            test: (p) => /[0-9]/.test(p) },
  { label: 'One special symbol',    test: (p) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(p) },
];

// ── Toast ──
const Toast = ({ toast }) => {
  if (!toast) return null;
  return (
    <div className={`toast toast--${toast.type}`}>
      {toast.type === 'success'
        ? <CheckCircle size={16} />
        : <AlertCircle size={16} />}
      <span>{toast.message}</span>
    </div>
  );
};

// ── Main Component ──
const Auth = () => {
  const [mode,        setMode]        = useState('login');   // 'login' | 'signup' | 'forgot'
  const [showPass,    setShowPass]    = useState(false);
  const [toast,       setToast]       = useState(null);

  const [username,    setUsername]    = useState('');
  const [phone,       setPhone]       = useState('');
  const [email,       setEmail]       = useState('');
  const [password,    setPassword]    = useState('');
  const [remember,    setRemember]    = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const strength = getPasswordStrength(password);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const resetFields = () => {
    setUsername(''); setPhone(''); setEmail('');
    setPassword(''); setForgotEmail('');
  };

  const validatePassword = (pw) =>
    pw.length >= 8 &&
    /[0-9]/.test(pw) &&
    /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pw);

  const persistAuthSession = (data = {}) => {
    if (data.token) {
      localStorage.setItem('token', data.token);
    }

    if (data.user) {
      localStorage.setItem('user', JSON.stringify(data.user));
    }

    localStorage.setItem('authSession', 'true');
    window.dispatchEvent(new Event('authStateChanged'));
  };

  // ── Handlers ──
 const handleLogin = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    return showToast("Please fill in all fields.", "error");
  }

  try {
    const response = await axios.post(
      "http://localhost:3000/auth/login",
      {
        email: email,
        password: password,
      }
    );

    console.log(response.data);

    persistAuthSession(response.data);

    showToast(
      response.data.message || "Login Successful!"
    );

    resetFields();

    // Redirect after login (optional)
    // window.location.href = "/dashboard";

  } catch (error) {
    console.log(error);

    showToast(
      error.response?.data?.message || "Login Failed",
      "error"
    );
  }
};
const handleSignup = async (e) => {
  e.preventDefault();

  if (!username || !phone || !email || !password) {
    return showToast("Please fill in all fields.", "error");
  }

  if (!validatePassword(password)) {
    return showToast(
      "Password needs 8+ chars, a number & a symbol.",
      "error"
    );
  }

  try {
    const response = await axios.post(
      "http://localhost:3000/auth/register",
      {
        name: username,
        phonenumber: phone,
        email: email,
        password: password,
      }
    );

    persistAuthSession(response.data);
    showToast(response.data.message || "Account Created Successfully!");

    resetFields();
    setMode("login");
  } catch (error) {
    console.log(error);

    showToast(
      error.response?.data?.message || "Registration Failed",
      "error"
    );
  }
};
  // const handleSignup = (e) => {
  //   e.preventDefault();
  //   if (!username || !phone || !email || !password)
  //     return showToast('Please fill in all fields.', 'error');
  //   if (!validatePassword(password))
  //     return showToast('Password needs 8+ chars, a number & a symbol.', 'error');
  //   showToast(`Account created! Welcome, ${username}! 🚀`);
  //   resetFields();
  //   setMode('login');
  // };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!forgotEmail) return showToast('Please enter your email address.', 'error');
    showToast(`Reset link sent to ${forgotEmail} 📧`);
    setForgotEmail('');
    setTimeout(() => setMode('login'), 2000);
  };

  const handleGoogleLogin = () =>
    showToast('Google Login UI ready! Connect Firebase to enable. 🔥');

  const handleGithubLogin = () =>
    showToast('GitHub Login UI ready! Connect Firebase to enable. 🐙');

  const switchMode = (newMode) => { resetFields(); setMode(newMode); };

  return (
    <div className="auth-page">
      <Toast toast={toast} />

      <div className="auth-box">

        {/* Logo */}
        <div className="auth-logo">
          <Rocket size={20} />
          <span>DevCruise</span>
        </div>

        {/* ══════════════ FORGOT PASSWORD ══════════════ */}
        {mode === 'forgot' && (
          <>
            <button className="back-btn" onClick={() => switchMode('login')}>
              <ArrowLeft size={15} /> Back to Login
            </button>
            <h2>Reset Password</h2>
            <p className="auth-subtitle">
              We'll send a password reset link to your email.
            </p>
            <form className="auth-form" onSubmit={handleForgotPassword}>
              <div className="input-group">
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="auth-submit-btn">
                Send Reset Link
              </button>
            </form>
          </>
        )}

        {/* ══════════════ LOGIN ══════════════ */}
        {mode === 'login' && (
          <>
            <h2>Welcome Back 👋</h2>
            <p className="auth-subtitle">Log in to your DevCruise account.</p>

            <form className="auth-form" onSubmit={handleLogin}>
              <div className="input-group">
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <Lock size={16} className="input-icon" />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPass(!showPass)}
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              <div className="auth-row">
                <label className="remember-label">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="forgot-link"
                  onClick={() => switchMode('forgot')}
                >
                  Forgot Password?
                </button>
              </div>

              <button type="submit" className="auth-submit-btn">Login</button>
            </form>

            <div className="auth-divider"><span>or continue with</span></div>

            <div className="social-btns">
              <button className="social-btn social-btn--google" onClick={handleGoogleLogin}>
                <Globe size={17} /> Google
              </button>
              <button className="social-btn social-btn--github" onClick={handleGithubLogin}>
                <GitFork size={17} /> GitHub
              </button>
            </div>

            <p className="auth-toggle">
              Don't have an account?{' '}
              <button onClick={() => switchMode('signup')} className="toggle-link">
                Sign Up
              </button>
            </p>
          </>
        )}

        {/* ══════════════ SIGNUP ══════════════ */}
        {mode === 'signup' && (
          <>
            <h2>Create Account 🚀</h2>
            <p className="auth-subtitle">Join DevCruise and start collaborating.</p>

            <form className="auth-form" onSubmit={handleSignup}>
              <div className="input-group">
                <User size={16} className="input-icon" />
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <Phone size={16} className="input-icon" />
                <input
                  type="tel"
                  placeholder="Mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <Lock size={16} className="input-icon" />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPass(!showPass)}
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              {/* Strength bar */}
              {password && (
                <div className="strength-section">
                  <div className="strength-bar">
                    {[1, 2, 3, 4].map((n) => (
                      <div
                        key={n}
                        className="strength-segment"
                        style={{ background: strength.score >= n ? strength.color : '#e8e4da' }}
                      />
                    ))}
                  </div>
                  <span className="strength-label" style={{ color: strength.color }}>
                    {strength.label}
                  </span>
                </div>
              )}

              {/* Rules */}
              <div className="password-rules">
                {passwordRules.map((rule) => {
                  const passed = rule.test(password);
                  return (
                    <div key={rule.label} className={`rule-item ${passed ? 'rule-pass' : 'rule-fail'}`}>
                      <CheckCircle size={12} />
                      {rule.label}
                    </div>
                  );
                })}
              </div>

              <button type="submit" className="auth-submit-btn">Create Account</button>
            </form>

            <div className="auth-divider"><span>or sign up with</span></div>

            <div className="social-btns">
              <button className="social-btn social-btn--google" onClick={handleGoogleLogin}>
                <Globe size={17} /> Google
              </button>
              <button className="social-btn social-btn--github" onClick={handleGithubLogin}>
                <GitFork size={17} /> GitHub
              </button>
            </div>

            <p className="auth-toggle">
              Already have an account?{' '}
              <button onClick={() => switchMode('login')} className="toggle-link">
                Login
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Auth;
