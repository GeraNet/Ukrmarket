import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './ProductDetail.css';

function ProductDetail() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const found = products.find(p => p.id === parseInt(id));
    setProduct(found);
    setLoading(false);
  }, [id]);

  if (loading) {
    return <div className="product-detail">Завантаження...</div>;
  }

  if (!product) {
    return <div className="product-detail">Товар не знайдено</div>;
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleContactTelegram = () => {
    const telegramUrl = `https://t.me/${product.sellerTelegram.replace('@', '')}`;
    window.open(telegramUrl, '_blank');
  };

  return (
    <div className="product-detail">
      <div className="product-container">
        <div className="product-gallery">
          {product.images && product.images.length > 0 && (
            <>
              <img src={product.images[currentImageIndex]} alt={product.title} />
              {product.images.length > 1 && (
                <>
                  <button onClick={prevImage} className="gallery-nav prev">❮</button>
                  <button onClick={nextImage} className="gallery-nav next">❯</button>
                  <div className="gallery-indicators">
                    {product.images.map((_, idx) => (
                      <button
                        key={idx}
                        className={`indicator ${idx === currentImageIndex ? 'active' : ''}`}
                        onClick={() => setCurrentImageIndex(idx)}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <div className="product-info-section">
          <h1>{product.title}</h1>
          <p className="price">{product.price} {product.currency}</p>

          <div className="seller-info">
            <h3>Продавець: {product.sellerName}</h3>
            <p>📍 Місто: {product.sellerCity}</p>
            <p>📊 Переглядів: {product.views}</p>
            <p>📅 Дата: {new Date(product.createdAt).toLocaleDateString('uk-UA')}</p>
          </div>

          <div className="description">
            <h3>Опис</h3>
            <p>{product.description}</p>
          </div>

          {product.paymentMethods && (
            <div className="payment-methods">
              <h3>{t('payment.title')}</h3>
              {product.paymentMethods.cash && (
                <p>✓ Готівкою в місті {product.paymentMethods.cashCity || product.sellerCity}</p>
              )}
              {product.paymentMethods.monobank && (
                <p>✓ Monobank: <a href={product.paymentMethods.monobankLink} target="_blank" rel="noopener noreferrer">Посилання</a></p>
              )}
              {product.paymentMethods.paypal && (
                <p>✓ PayPal: <a href={product.paymentMethods.paypalLink} target="_blank" rel="noopener noreferrer">Посилання</a></p>
              )}
              {product.paymentMethods.other && (
                <p>✓ Інший спосіб: <a href={product.paymentMethods.otherLink} target="_blank" rel="noopener noreferrer">Посилання</a></p>
              )}
            </div>
          )}

          <div className="contact-section">
            <button onClick={handleContactTelegram} className="btn-telegram">
              💬 Написати в Telegram: {product.sellerTelegram}
            </button>
          </div>

          <button onClick={() => navigate('/products')} className="btn-back">
            ← Назад до товарів
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
