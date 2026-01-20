import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { createOrder } from '../services/firebase';
import './CheckoutForm.css';

function CheckoutForm({ onBack }) {
  const { cart, getTotalPrice, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    emailConfirm: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Limpiar error al escribir
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'El teléfono debe tener 10 dígitos';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (formData.email !== formData.emailConfirm) {
      newErrors.emailConfirm = 'Los emails no coinciden';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const order = {
        buyer: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email
        },
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        total: getTotalPrice(),
        date: new Date().toISOString()
      };

      const id = await createOrder(order);
      console.log('Orden creada con ID:', id);
      setOrderId(id);
      setLoading(false);
      // El carrito se limpiará cuando el usuario haga clic en "Volver al inicio"
    } catch (error) {
      console.error('Error al crear la orden:', error);
      alert('Hubo un error al procesar tu orden. Por favor, intenta nuevamente.');
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="checkout-form checkout-form--success">
        <div className="checkout-form__success-icon">✓</div>
        <h2>¡Compra realizada con éxito!</h2>
        <p>Tu número de orden es:</p>
        <div className="checkout-form__order-id">{orderId}</div>
        <p className="checkout-form__success-message">
          Guarda este número para hacer seguimiento de tu pedido.
          Recibirás un email de confirmación en {formData.email}
        </p>
        <a 
          href="/" 
          className="checkout-form__home-button"
          onClick={() => clear()}
        >
          Volver al inicio
        </a>
      </div>
    );
  }

  return (
    <div className="checkout-form">
      <h2 className="checkout-form__title">Finalizar Compra</h2>
      
      <form onSubmit={handleSubmit} className="checkout-form__form">
        <div className="checkout-form__group">
          <label htmlFor="name">Nombre completo *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="checkout-form__error">{errors.name}</span>}
        </div>

        <div className="checkout-form__group">
          <label htmlFor="phone">Teléfono *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="1234567890"
            className={errors.phone ? 'error' : ''}
          />
          {errors.phone && <span className="checkout-form__error">{errors.phone}</span>}
        </div>

        <div className="checkout-form__group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="checkout-form__error">{errors.email}</span>}
        </div>

        <div className="checkout-form__group">
          <label htmlFor="emailConfirm">Confirmar Email *</label>
          <input
            type="email"
            id="emailConfirm"
            name="emailConfirm"
            value={formData.emailConfirm}
            onChange={handleChange}
            placeholder="tu@email.com"
            className={errors.emailConfirm ? 'error' : ''}
          />
          {errors.emailConfirm && <span className="checkout-form__error">{errors.emailConfirm}</span>}
        </div>

        <div className="checkout-form__summary">
          <h3>Resumen de compra</h3>
          <div className="checkout-form__items">
            {cart.map(item => (
              <div key={item.id} className="checkout-form__item">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-form__total">
            <span>Total:</span>
            <span>${getTotalPrice().toFixed(2)}</span>
          </div>
        </div>

        <div className="checkout-form__actions">
          <button 
            type="button" 
            onClick={onBack}
            className="checkout-form__back"
            disabled={loading}
          >
            Volver
          </button>
          <button 
            type="submit"
            className="checkout-form__submit"
            disabled={loading}
          >
            {loading ? 'Procesando...' : 'Confirmar compra'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CheckoutForm;
