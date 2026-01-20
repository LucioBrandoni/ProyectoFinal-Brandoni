import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import ItemCount from './ItemCount';
import './ItemDetail.css';

function ItemDetail({ id, name, img, category, description, price, stock }) {
  const [quantityAdded, setQuantityAdded] = useState(0);
  const { addItem } = useCart();

  const onAdd = (quantity) => {
    setQuantityAdded(quantity);
    addItem({ id, name, img, price, stock }, quantity);
  };

  return (
    <article className="item-detail">
      <div className="item-detail__image-container">
        <img src={img} alt={name} className="item-detail__image" />
      </div>
      <div className="item-detail__info">
        <div className="item-detail__category">{category}</div>
        <h2 className="item-detail__title">{name}</h2>
        <p className="item-detail__description">{description}</p>
        <div className="item-detail__price">${price.toFixed(2)}</div>
        <div className="item-detail__stock">
          {stock > 0 ? `Stock disponible: ${stock} unidades` : 'Sin stock'}
        </div>
        {quantityAdded > 0 ? (
          <div className="item-detail__actions">
            <Link to="/cart" className="item-detail__go-to-cart">
              Ir al carrito
            </Link>
            <Link to="/" className="item-detail__continue-shopping">
              Seguir comprando
            </Link>
          </div>
        ) : (
          <ItemCount stock={stock} initial={1} onAdd={onAdd} />
        )}
        <Link to="/" className="item-detail__back">
          ← Volver al catálogo
        </Link>
      </div>
    </article>
  );
}

export default ItemDetail;
