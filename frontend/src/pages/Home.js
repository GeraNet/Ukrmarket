import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Home.css';

function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categories = [
    { id: 'electronics', name: 'Електроніка' },
    { id: 'furniture', name: 'Меблі' },
    { id: 'clothes', name: 'Одяг' },
    { id: 'food', name: 'Їжа' },
    { id: 'services', name: 'Послуги' },
    { id: 'other', name: 'Інше' }
  ];

  return (
    <div className="home">
      <div className="hero">
        <h1>{t('home.title')}</h1>
        <p>{t('home.subtitle')}</p>
        
        <form onSubmit={handleSearch} className="search-form">
          <input 
            type="text" 
            placeholder={t('home.searchPlaceholder')} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">{t('home.search')}</button>
        </form>
      </div>

      <div className="categories-section">
        <h2>{t('home.categories')}</h2>
        <div className="categories-grid">
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => navigate(`/products?category=${cat.id}`)}
              className="category-card"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="info-section">
        <h2>Про UkrMarket</h2>
        <p>Маркетплейс для українців у Німеччині, де ви можете купловати та продавати товари безпосередньо</p>
      </div>
    </div>
  );
}

export default Home;
