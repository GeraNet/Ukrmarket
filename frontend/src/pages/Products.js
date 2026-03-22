import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Products.css';

function Products() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Загрузити дані з localStorage (моки дані для GitHub Pages)
    const mockProducts = JSON.parse(localStorage.getItem('products') || '[]');
    
    const search = searchParams.get('search')?.toLowerCase() || '';
    const category = searchParams.get('category') || '';

    let filtered = mockProducts;

    if (search) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search)
      );
    }

    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }

    setProducts(filtered);
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return <div className="products-page"><p>{t('home.search')}...</p></div>;
  }

  return (
    <div className="products-page">
      <div className="products-container">
        <h1>{t('nav.products')}</h1>
        
        {products.length === 0 ? (
          <p className="no-products">Немає товарів</p>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <Link to={`/products/${product.id}`} key={product.id} className="product-card">
                {product.images && product.images.length > 0 && (
                  <img src={product.images[0]} alt={product.title} className="product-image" />
                )}
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <p className="price">{product.price} {product.currency}</p>
                  <p className="seller">Продавець: {product.sellerName}</p>
                  <p className="city">{product.sellerCity}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
