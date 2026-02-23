import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Checkout } from './components/Checkout';
import { COURSE_CONTENT } from './data';
import { User, Product } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'login' | 'dashboard'>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('lumina_session_user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setView('dashboard');
      } catch (e) {
        console.error("Failed to parse saved user", e);
      }
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    sessionStorage.setItem('lumina_session_user', JSON.stringify(loggedInUser));
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem('lumina_session_user');
    setView('landing');
  };

  const handleBuyProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  if (view === 'dashboard' && user) {
    return (
      <Dashboard 
        user={user} 
        modules={COURSE_CONTENT} 
        onLogout={handleLogout} 
      />
    );
  }

  if (view === 'login') {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <LandingPage 
        onLoginClick={() => setView('login')} 
        onBuyClick={handleBuyProduct} 
      />
      {selectedProduct && (
        <Checkout 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </>
  );
};

export default App;
