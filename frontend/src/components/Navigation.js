import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Navigation.css';

function Navigation({ user, onLogout }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🇺🇦 UkrMarket
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="nav-link">{t('nav.home')}</Link>
          <Link to="/products" className="nav-link">{t('nav.products')}</Link>
          
          {user && (
            <>
              <Link to="/create-product" className="nav-link">{t('nav.createProduct')}</Link>
              <Link to="/my-products" className="nav-link">{t('nav.myProducts')}</Link>
              <Link to="/profile" className="nav-link">{t('nav.profile')}</Link>
              <button onClick={handleLogout} className="nav-link logout">{t('nav.logout')}</button>
            </>
          )}

          {!user && (
            <>
              <Link to="/login" className="nav-link">{t('nav.login')}</Link>
              <Link to="/register" className="nav-link">{t('nav.register')}</Link>
            </>
          )}
        </div>

        <div className="language-selector">
          <button 
            onClick={() => changeLanguage('uk')} 
            className={i18n.language === 'uk' ? 'active' : ''}
            title="Українська"
          >
            🇺🇦
          </button>
          <button 
            onClick={() => changeLanguage('en')} 
            className={i18n.language === 'en' ? 'active' : ''}
            title="English"
          >
            🇺🇸
          </button>
          <button 
            onClick={() => changeLanguage('de')} 
            className={i18n.language === 'de' ? 'active' : ''}
            title="Deutsch"
          >
            🇩🇪
          </button>
          <button 
            onClick={() => changeLanguage('ru')} 
            className={i18n.language === 'ru' ? 'active' : ''}
            title="Русский"
          >
            🇷🇺
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
