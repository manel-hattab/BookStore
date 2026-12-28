import { useState, useEffect } from 'react';
import api from '../services/api';

const statuses = ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'];

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/orders')
      .then((res) => setOrders(res.data))
      .catch(() => setError('Impossible de charger les commandes'));
  }, []);

  const changeStatus = async (id, status) => {
    try {
      setError('');
      await api.put(`/orders/${id}/status`, { status });
      setOrders(orders.map((o) => (o._id === id ? { ...o, status } : o)));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <div className="form">
      <h2>Toutes les commandes</h2>
      {error && <p className="error">{error}</p>}
      {orders.map((o) => (
        <div key={o._id} className="card">
          <p>{o.user?.name} ({o.user?.email})</p>
          {o.items.map((i) => <p key={i._id}>{i.book?.title} x {i.quantity}</p>)}
          <p>{o.deliveryAddress}, <strong>{o.totalPrice} DT</strong></p>
          <select value={o.status} disabled={o.status === 'annulee'}
            onChange={(e) => changeStatus(o._id, e.target.value)}>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      ))}
    </div>
  );
}