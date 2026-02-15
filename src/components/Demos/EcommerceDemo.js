import React, { useState } from 'react';

const EcommerceDemo = () => {
  const [products] = useState([
    { id: 1, name: 'MacBook Pro M3', price: 2499, category: 'laptop', image: '💻' },
    { id: 2, name: 'iPhone 15 Pro', price: 1199, category: 'phone', image: '📱' },
    { id: 3, name: 'AirPods Pro', price: 249, category: 'audio', image: '🎧' },
  ]);

  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('all');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(p => p.category === filter);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="ecommerce-demo">
      <div className="demo-header">
        <h3>🛒 Démo E-commerce React/Node.js/MongoDB</h3>
        <p>Version simplifiée avec fonctionnalités principales</p>
      </div>

      <div className="ecommerce-grid">
        <div className="filters">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            Tous les produits
          </button>
          <button className={filter === 'laptop' ? 'active' : ''} onClick={() => setFilter('laptop')}>
            💻 Ordinateurs
          </button>
          <button className={filter === 'phone' ? 'active' : ''} onClick={() => setFilter('phone')}>
            📱 Smartphones
          </button>
        </div>

        <div className="products-section">
          <h4>Produits ({filteredProducts.length})</h4>
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <h5>{product.name}</h5>
                <p className="price">${product.price}</p>
                <button onClick={() => addToCart(product)} className="add-to-cart-btn">
                  + Ajouter au panier
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <h4>🛍️ Panier ({cart.length} articles)</h4>
          
          {cart.length === 0 ? (
            <p className="empty-cart">Votre panier est vide</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.cartId} className="cart-item">
                    <span>{item.image} {item.name}</span>
                    <div>
                      <span className="item-price">${item.price}</span>
                      <button onClick={() => removeFromCart(item.cartId)} className="remove-btn">
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="cart-total">
                <strong>Total: ${total}</strong>
              </div>
              
              {!orderPlaced ? (
                <button onClick={() => setOrderPlaced(true)} className="checkout-btn">
                  💳 Passer la commande
                </button>
              ) : (
                <div className="order-success">
                  <p>✅ Commande confirmée !</p>
                  <p>ID de commande: ORD-{Date.now().toString().slice(-6)}</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EcommerceDemo;