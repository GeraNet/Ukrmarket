import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './App.css';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateProduct from './pages/CreateProduct';
import Profile from './pages/Profile';
import MyProducts from './pages/MyProducts';
import Datenschutz from './pages/Datenschutz';
import Impressum from './pages/Impressum';

// Components
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  const { i18n } = useTranslation();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      // Перевірити токен
      setUser({ token });
    }
  }, [token]);

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
  };

  const handleLogin = (userToken) => {
    setToken(userToken);
    localStorage.setItem('token', userToken);
  };

  return (
    <Router basename={process.env.PUBLIC_URL || '/'}>
      <div className="App">
        <Navigation user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleLogin} />} />
          <Route path="/create-product" element={<CreateProduct token={token} />} />
          <Route path="/profile" element={<Profile token={token} />} />
          <Route path="/my-products" element={<MyProducts token={token} />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/impressum" element={<Impressum />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
