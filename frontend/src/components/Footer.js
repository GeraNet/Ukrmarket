import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Footer.css';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>UkrMarket</h3>
          <p>Маркетплейс для українців у Німеччині</p>
        </div>

        <div className="footer-section">
          <h4>{t('footer.contact')}</h4>
          <p>Email: info@ukrmarket.de</p>
          <p>Telegram: @UkrMarketDE</p>
        </div>

        <div className="footer-section">
          <h4>{t('footer.privacy')}</h4>
          <Link to="/datenschutz">{t('footer.privacy')}</Link>
          <Link to="/impressum">{t('footer.impressum')}</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 UkrMarket. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
