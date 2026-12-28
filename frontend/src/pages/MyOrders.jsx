import { useState, useEffect } from 'react';
import api from '../services/api';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch(() => setError('Impossible de charger les commandes'));
  }, []);

  return (
    <div className="form">
      <h2>Mes commandes</h2>
      {error && <p className="error">{error}</p>}
      {orders.map((o) => (
        <div key={o._id} className="card">
          <p>{new Date(o.createdAt).toLocaleDateString('fr-FR')} <span className="badge">{o.status}</span></p>
          {o.items.map((i) => (
            <p key={i._id}>{i.book?.title} x {i.quantity}</p>
          ))}
          <p><strong>Total : {o.totalPrice} DT</strong></p>
        </div>
      ))}
    </div>
  );
}