import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './CreateProduct.css';

function CreateProduct({ token }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setCurrentUser(user);
  }, [token, navigate]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    currency: 'EUR',
    category: 'other',
    sellerTelegram: '',
    sellerCity: '',
    images: [],
    paymentCash: true,
    paymentCashCity: '',
    paymentMonobank: false,
    paymentMonobankLink: '',
    paymentPaypal: false,
    paymentPaypalLink: '',
    paymentOther: false,
    paymentOtherLink: ''
  });

  const [previewImages, setPreviewImages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 5) {
      setError('Максимум 5 фото');
      return;
    }

    const previews = [];
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        previews.push(reader.result);
        if (previews.length === files.length) {
          setPreviewImages(previews);
        }
      };
      reader.readAsDataURL(file);
    });

    setFormData({ ...formData, images: files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.title || !formData.description || !formData.price) {
        setError('Заповніть всі обов\'язкові поля');
        setLoading(false);
        return;
      }

      if (previewImages.length === 0) {
        setError('Додайте мінімум одне фото');
        setLoading(false);
        return;
      }

      // Створення нового товара
      const products = JSON.parse(localStorage.getItem('products') || '[]');
      const newProduct = {
        id: Date.now(),
        ...formData,
        images: previewImages,
        sellerName: currentUser.username,
        sellerTelegram: formData.sellerTelegram || currentUser.telegramNickname,
        sellerCity: formData.sellerCity || currentUser.city,
        createdAt: new Date().toISOString(),
        views: 0
      };

      products.push(newProduct);
      localStorage.setItem('products', JSON.stringify(products));

      navigate('/my-products');
    } catch (err) {
      setError('Помилка при створенні товара');
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    return <div className="create-product-page">Завантаження...</div>;
  }

  return (
    <div className="create-product-page">
      <div className="form-container">
        <h1>{t('product.add')}</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t('product.title')} *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder={t('product.title')}
            />
          </div>

          <div className="form-group">
            <label>{t('product.description')} *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder={t('product.description')}
              rows="4"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('product.price')} *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                placeholder="0.00"
              />
            </div>
            <div className="form-group">
              <label>{t('product.currency')}</label>
              <select name="currency" value={formData.currency} onChange={handleChange}>
                <option value="EUR">EUR</option>
                <option value="UAH">UAH</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('product.category')}</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="electronics">Електроніка</option>
                <option value="furniture">Меблі</option>
                <option value="clothes">Одяг</option>
                <option value="food">Їжа</option>
                <option value="services">Послуги</option>
                <option value="other">Інше</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t('product.telegram')} *</label>
              <input
                type="text"
                name="sellerTelegram"
                value={formData.sellerTelegram}
                onChange={handleChange}
                required
                placeholder="@yourTelegram"
              />
            </div>
          </div>

          <div className="form-group">
            <label>{t('product.city')} *</label>
            <input
              type="text"
              name="sellerCity"
              value={formData.sellerCity}
              onChange={handleChange}
              required
              placeholder="Берлін, Мюнхен, etc"
            />
          </div>

          <div className="form-group">
            <label>{t('product.photos')} *</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              required
            />
            {previewImages.length > 0 && (
              <div className="preview-images">
                {previewImages.map((img, idx) => (
                  <img key={idx} src={img} alt={`Preview ${idx}`} />
                ))}
              </div>
            )}
          </div>

          <h3>{t('payment.title')}</h3>

          <div className="form-group checkbox">
            <input
              type="checkbox"
              name="paymentCash"
              checked={formData.paymentCash}
              onChange={handleChange}
            />
            <label>{t('payment.cash')}</label>
          </div>

          {formData.paymentCash && (
            <div className="form-group">
              <input
                type="text"
                name="paymentCashCity"
                value={formData.paymentCashCity}
                onChange={handleChange}
                placeholder={t('payment.cashCity')}
              />
            </div>
          )}

          <div className="form-group checkbox">
            <input
              type="checkbox"
              name="paymentMonobank"
              checked={formData.paymentMonobank}
              onChange={handleChange}
            />
            <label>Monobank</label>
          </div>

          {formData.paymentMonobank && (
            <div className="form-group">
              <input
                type="text"
                name="paymentMonobankLink"
                value={formData.paymentMonobankLink}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
          )}

          <div className="form-group checkbox">
            <input
              type="checkbox"
              name="paymentPaypal"
              checked={formData.paymentPaypal}
              onChange={handleChange}
            />
            <label>PayPal</label>
          </div>

          {formData.paymentPaypal && (
            <div className="form-group">
              <input
                type="text"
                name="paymentPaypalLink"
                value={formData.paymentPaypalLink}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
          )}

          <div className="form-group checkbox">
            <input
              type="checkbox"
              name="paymentOther"
              checked={formData.paymentOther}
              onChange={handleChange}
            />
            <label>{t('payment.other')}</label>
          </div>

          {formData.paymentOther && (
            <div className="form-group">
              <input
                type="text"
                name="paymentOtherLink"
                value={formData.paymentOtherLink}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Завантаження...' : t('product.add')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateProduct;
