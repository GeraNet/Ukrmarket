import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Auth.css';

function Register({ onLogin }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (username.length < 3) {
        setError('Ім\'я користувача повинно бути не менше 3 символів');
        setLoading(false);
        return;
      }

      if (password.length < 6) {
        setError('Пароль повинен бути не менше 6 символів');
        setLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setError('Паролі не збігаються');
        setLoading(false);
        return;
      }

      // Перевірка чи користувач вже існує
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find(u => u.username === username)) {
        setError('Користувач вже існує');
        setLoading(false);
        return;
      }

      // Создание нового користувача
      const newUser = {
        id: Date.now(),
        username,
        password, // В реальному додатку хешувати пароль
        telegramNickname: '',
        city: '',
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      // Автоматичний логін
      const token = 'token_' + newUser.id;
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      onLogin(token);
      navigate('/');
    } catch (err) {
      setError('Помилка при реєстрації');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-form">
        <h2>{t('auth.register')}</h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t('auth.username')}</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder={t('auth.username')}
            />
          </div>

          <div className="form-group">
            <label>{t('auth.password')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder={t('auth.password')}
            />
          </div>

          <div className="form-group">
            <label>Підтвердити пароль</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Підтвердити пароль"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Завантаження...' : t('auth.register')}
          </button>
        </form>

        <p className="auth-toggle">
          {t('auth.alreadyHaveAccount')} <Link to="/login">{t('auth.login')}</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
