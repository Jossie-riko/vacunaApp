import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5001/api/auth/login', {
        email,
        password
      });

      if (response.data.success) {
        setUser(response.data.usuario);
        localStorage.setItem('user', JSON.stringify(response.data.usuario));
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#667eea"/>
              <path d="M2 17L12 22L22 17" stroke="#764ba2" strokeWidth="2"/>
              <path d="M2 12L12 17L22 12" stroke="#667eea" strokeWidth="2"/>
            </svg>
          </div>
          <h1>VacunaApp</h1>
          <p>Sistema de Registro de Vacunación</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>📧 Correo Electrónico</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@vacunaapp.com"
              required
            />
          </div>

          <div className="form-group">
            <label>🔒 Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="login-footer">
          <p className="demo-info">
            🔑 <strong>Usuario demo:</strong> admin@vacunaapp.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;