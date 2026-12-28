import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Accueil() {
  const [message, setMessage] = useState('Chargement...');

  useEffect(() => {
    api.get('/books')
      .then((res) => setMessage(`${res.data.length} livre(s) disponible(s)`))
      .catch(() => setMessage('API inaccessible'));
  }, []);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Bienvenue sur BookStore</h1>
      <p>{message}</p>
    </div>
  );
}