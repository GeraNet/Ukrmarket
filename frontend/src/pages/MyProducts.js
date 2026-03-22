import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './MyProducts.css';

function MyProducts({ token }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setCurrentUser(user);

    const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const userProducts = allProducts.filter(p => p.sellerName === user.username);
    setProducts(userProducts);
    setLoading(false);
  }, [token, navigate]);

  const handleDelete = (productId) => {
    if (window.confirm('Видалити цей товар?')) {
      const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const updated = allProducts.filter(p => p.id !== productId);
      localStorage.setItem('products', JSON.stringify(updated));
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  if (loading) {
    return <div className="my-products">Завантаження...</div>;
  }

  return (
    <div className="my-products">
      <div className="container">
        <h1>{t('nav.myProducts')}</h1>

        {products.length === 0 ? (
          <div className="no-products">
            <p>У вас немає товарів</p>
            <Link to="/create-product" className="btn-create">
              {t('nav.createProduct')}
            </Link>
          </div>
        ) : (
          <>
            <div className="products-table">
              <table>
                <thead>
                  <tr>
                    <th>Назва</th>
                    <th>Ціна</th>
                    <th>Переглядів</th>
                    <th>Дата</th>
                    <th>Дії</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>{product.title}</td>
                      <td>{product.price} {product.currency}</td>
                      <td>{product.views || 0}</td>
                      <td>{new Date(product.createdAt).toLocaleDateString('uk-UA')}</td>
                      <td>
                        <Link to={`/products/${product.id}`} className="btn-view">
                          Переглянути
                        </Link>
                        <button 
                          onClick={() => handleDelete(product.id)} 
                          className="btn-delete"
                        >
                          Видалити
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Link to="/create-product" className="btn-create-bottom">
              {t('nav.createProduct')}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default MyProducts;
