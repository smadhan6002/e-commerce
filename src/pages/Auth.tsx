import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { setUser, setIsAdmin } = useStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Admin mock login
    if (formData.email === 'admin@kinetic.com') {
      setIsAdmin(true);
      setUser({ name: 'Admin User', email: formData.email, role: 'admin' });
      navigate('/admin');
      return;
    }
    
    // Normal user login
    setUser({ name: formData.name || 'Demo User', email: formData.email, role: 'user' });
    navigate('/dashboard');
  };

  return (
    <div className="auth-page container section-padding animate-fade-in" style={{ maxWidth: '400px' }}>
      <div className="card" style={{ padding: '2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          {isLogin ? 'Sign In to Kinetic' : 'Create an Account'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Full Name</label>
              <input 
                type="text" 
                className="input-field" 
                required 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              placeholder="demo@example.com / admin@kinetic.com"
              required 
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Password</label>
            <input 
              type="password" 
              className="input-field" 
              required 
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          {isLogin && (
            <div style={{ textAlign: 'right', marginBottom: '1.5rem' }}>
              <button type="button" className="btn-ghost" style={{ fontSize: '0.85rem', padding: 0 }}>
                Forgot Password?
              </button>
            </div>
          )}
          
          <button type="submit" className="btn-primary" style={{ width: '100%', marginBottom: '1.5rem' }}>
            {isLogin ? 'Sign In' : 'Register'}
          </button>
        </form>
        
        <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button" 
            style={{ color: 'var(--text-primary)', fontWeight: 600, textDecoration: 'underline' }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Register' : 'Sign In'}
          </button>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
        <p>Demo Admin Login: email: <b>admin@kinetic.com</b></p>
      </div>
    </div>
  );
};

export default Auth;
