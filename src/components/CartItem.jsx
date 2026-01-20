import React from 'react';
import './CartItem.css';

function CartItem({ id, name, price, quantity, img, onRemove }) {
  return (
    <div className="cart-item">
      <img src={img} alt={name} className="cart-item__image" />
      <div className="cart-item__info">
        <h3 className="cart-item__name">{name}</h3>
        <p className="cart-item__price">Precio unitario: ${price.toFixed(2)}</p>
        <p className="cart-item__quantity">Cantidad: {quantity}</p>
        <p className="cart-item__subtotal">Subtotal: ${(price * quantity).toFixed(2)}</p>
      </div>
      <button 
        className="cart-item__remove"
        onClick={() => onRemove(id)}
        aria-label="Eliminar producto"
      >
        ✕
      </button>
    </div>
  );
}

export default CartItem;
