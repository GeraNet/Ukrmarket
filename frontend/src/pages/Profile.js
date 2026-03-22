import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile({ token }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    telegramNickname: '',
    city: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    setUser(currentUser);
    setFormData({
      telegramNickname: currentUser.telegramNickname || '',
      city: currentUser.city || ''
    });
    setLoading(false);
  }, [token, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const updatedUser = {
        ...user,
        ...formData
      };

      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex(u => u.id === user.id);
      if (userIndex >= 0) {
        users[userIndex] = { ...users[userIndex], ...formData };
        localStorage.setItem('users', JSON.stringify(users));
      }

      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setSuccess('Профіль оновлено успішно!');
    } catch (err) {
      setError('Помилка при оновленні профілю');
    }
  };

  if (loading) {
    return <div className="profile">Завантаження...</div>;
  }

  return (
    <div className="profile">
      <div className="profile-container">
        <h1>Профіль</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="profile-card">
          <h2>Інформація про користувача</h2>
          
          <div className="info-row">
            <label>Ім'я користувача:</label>
            <p>{user?.username}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Нік Telegram:</label>
              <input
                type="text"
                name="telegramNickname"
                value={formData.telegramNickname}
                onChange={handleChange}
                placeholder="@yourTelegram"
              />
            </div>

            <div className="form-group">
              <label>Місто:</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Берлін, Мюнхен, тощо"
              />
            </div>

            <button type="submit" className="btn-primary">
              Оновити профіль
            </button>
          </form>

          <div className="additional-info">
            <h3>Додаткова інформація</h3>
            <p>Дата реєстрації: {new Date(user?.createdAt).toLocaleDateString('uk-UA')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
