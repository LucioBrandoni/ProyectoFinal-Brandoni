import React, { useState } from 'react';
import { uploadProductsToFirestore } from '../services/seedProducts';

function UploadProducts() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleUpload = async () => {
    setLoading(true);
    setMessage('Subiendo productos a Firestore...');
    try {
      await uploadProductsToFirestore();
      setMessage('✅ ¡Productos subidos exitosamente!');
    } catch (error) {
      setMessage('❌ Error al subir productos: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Subir Productos a Firestore</h2>
      <p>Este componente solo se usa UNA VEZ para poblar la base de datos.</p>
      <button 
        onClick={handleUpload}
        disabled={loading}
        style={{
          padding: '1rem 2rem',
          fontSize: '1.2rem',
          background: loading ? '#ccc' : '#2ecc71',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Subiendo...' : 'Subir Productos'}
      </button>
      {message && <p style={{ marginTop: '1rem', fontSize: '1.1rem' }}>{message}</p>}
    </div>
  );
}

export default UploadProducts;
