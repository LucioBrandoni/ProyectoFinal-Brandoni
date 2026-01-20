import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import CartItem from './CartItem';
import CheckoutForm from './CheckoutForm';
import './Cart.css';

function Cart() {
  const { cart, removeItem, clear, getTotalPrice } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="cart cart--empty">
        <h2>Tu carrito está vacío</h2>
        <p>¡Agrega productos para comenzar tu compra!</p>
        <Link to="/" className="cart__back-button">
          Ver productos
        </Link>
      </div>
    );
  }

  if (showCheckout) {
    return <CheckoutForm onBack={() => setShowCheckout(false)} />;
  }

  return (
    <div className="cart">
      <h2 className="cart__title">Carrito de Compras</h2>
      
      <div className="cart__items">
        {cart.map(item => (
          <CartItem 
            key={item.id} 
            {...item} 
            onRemove={removeItem}
          />
        ))}
      </div>

      <div className="cart__summary">
        <div className="cart__total">
          <span>Total:</span>
          <span className="cart__total-price">${getTotalPrice().toFixed(2)}</span>
        </div>
        
        <div className="cart__actions">
          <button 
            className="cart__clear-button"
            onClick={clear}
          >
            Vaciar carrito
          </button>
          <button 
            className="cart__checkout-button"
            onClick={() => setShowCheckout(true)}
          >
            Finalizar compra
          </button>
        </div>
      </div>

      <Link to="/" className="cart__continue-shopping">
        ← Seguir comprando
      </Link>
    </div>
  );
}

export default Cart;
