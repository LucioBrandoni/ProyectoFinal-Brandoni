import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import "./CartWidget.css";

function CartWidget() {
  const { getTotalQuantity } = useCart();
  const totalQuantity = getTotalQuantity();

  return (
    <Link to="/cart" className="cart-widget">
      <span role="img" aria-label="carrito" className="cart-widget__icon">🛒</span>
      {totalQuantity > 0 && (
        <span className="cart-widget__badge">{totalQuantity}</span>
      )}
    </Link>
  );
}

export default CartWidget;
