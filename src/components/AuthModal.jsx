import React, { useState } from 'react';
import { X, Lock, Mail, User, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';

export function AuthModal({ onClose, onLoginSuccess }) {
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    setError('');
    setSuccess('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);

    try {
      // 1. Fetch current users list from the cloud database
      const response = await fetch('https://extendsclass.com/api/json-storage/bin/ffddabf');
      if (!response.ok) {
        throw new Error('Could not connect to authentication database.');
      }
      const data = await response.json();
      const storedUsers = data.users || [];

      if (activeTab === 'login') {
        // Login validation
        const matchedUser = storedUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
        );

        if (matchedUser) {
          setSuccess('Welcome back!');
          setTimeout(() => {
            onLoginSuccess(matchedUser);
            if (onClose) onClose();
          }, 1000);
        } else {
          setError('Invalid email or password.');
          setIsLoading(false);
        }
      } else {
        // Sign Up validation
        if (!name.trim()) {
          setError('Please enter your name.');
          setIsLoading(false);
          return;
        }

        const emailExists = storedUsers.some(
          (u) => u.email.toLowerCase() === email.toLowerCase().trim()
        );

        if (emailExists) {
          setError('An account with this email already exists.');
          setIsLoading(false);
          return;
        }

        const newUser = {
          name: name.trim(),
          email: email.toLowerCase().trim(),
          password: password
        };

        const updatedUsers = [...storedUsers, newUser];

        // 2. Put the updated users list back to the cloud database
        const updateResponse = await fetch('https://extendsclass.com/api/json-storage/bin/ffddabf', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Security-key': 'farmlens_auth_secure_9e5c3e7b1a20'
          },
          body: JSON.stringify({ users: updatedUsers })
        });

        if (!updateResponse.ok) {
          throw new Error('Failed to register user to cloud database.');
        }

        setSuccess('Account created successfully!');
        setTimeout(() => {
          onLoginSuccess(newUser);
          if (onClose) onClose();
        }, 1000);
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError(err.message || 'A network error occurred. Please check your internet connection and try again.');
      setIsLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(9, 19, 16, 0.9)',
    color: '#ECFDF5',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    padding: '10px 40px 10px 38px',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s'
  };

  const iconStyle = {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-muted)'
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: onClose ? 'rgba(0, 0, 0, 0.85)' : 'radial-gradient(circle at top, #064E3B 0%, #04100C 100%)',
      backdropFilter: 'blur(10px)',
      zIndex: 500,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '420px',
        padding: '32px',
        position: 'relative'
      }}>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              position: 'absolute', right: '16px', top: '16px',
              background: 'rgba(255,255,255,0.1)', border: 'none', color: '#FFF',
              borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>
        )}

        {/* Tabs switcher */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)', marginBottom: '24px' }}>
          <button
            onClick={() => { if (!isLoading) { setActiveTab('login'); setError(''); setSuccess(''); } }}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'login' ? '2px solid #34D399' : '2px solid transparent',
              color: activeTab === 'login' ? '#34D399' : 'var(--text-muted)',
              paddingBottom: '12px',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
          >
            Login
          </button>
          <button
            onClick={() => { if (!isLoading) { setActiveTab('signup'); setError(''); setSuccess(''); } }}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === 'signup' ? '2px solid #34D399' : '2px solid transparent',
              color: activeTab === 'signup' ? '#34D399' : 'var(--text-muted)',
              paddingBottom: '12px',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
          >
            Sign Up
          </button>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', color: '#FFFFFF', textAlign: 'center' }}>
          {activeTab === 'login' ? 'Welcome to FarmLens' : 'Create FarmLens Account'}
        </h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '20px' }}>
          {activeTab === 'login' ? 'Log in to save diagnostics to your farming history' : 'Sign up to store diagnostics and access personalized extension guides'}
        </p>

        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#F87171', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', marginBottom: '16px' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#34D399', padding: '10px', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', marginBottom: '16px' }}>
            <CheckCircle size={16} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {activeTab === 'signup' && (
            <div style={{ position: 'relative' }}>
              <User size={16} style={iconStyle} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                style={inputStyle}
                disabled={isLoading}
                required
              />
            </div>
          )}

          <div style={{ position: 'relative' }}>
            <Mail size={16} style={iconStyle} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              style={inputStyle}
              disabled={isLoading}
              required
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={16} style={iconStyle} />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 chars)"
              style={inputStyle}
              disabled={isLoading}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
              style={{
                position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', color: 'var(--text-muted)', cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary"
            style={{
              padding: '12px',
              fontSize: '0.95rem',
              fontWeight: 700,
              width: '100%',
              marginTop: '8px',
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {isLoading ? 'Connecting...' : (activeTab === 'login' ? 'Log In' : 'Create Account')}
          </button>
        </form>
      </div>
    </div>
  );
}
