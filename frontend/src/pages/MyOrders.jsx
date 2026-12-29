import { useState, useEffect } from 'react';
import api from '../services/api';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadOrders = () =>
    api.get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch(() => setError('Impossible de charger les commandes'));

  useEffect(() => { loadOrders(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Annuler cette commande ?')) return;
    try {
      setError('');
      setMessage('');
      await api.put(`/orders/${id}/cancel`);
      setMessage('Votre commande a été annulée');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur d'annulation");
    }
    loadOrders(); // actualise dans les deux cas
  };

  return (
    <div className="form">
      <h2>Mes commandes</h2>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      {orders.map((o) => (
        <div key={o._id} className="card">
          <p>{new Date(o.createdAt).toLocaleDateString('fr-FR')} <span className="badge">{o.status}</span></p>
          {o.items.map((i) => (
            <p key={i._id}>{i.book?.title} x {i.quantity}</p>
          ))}
          <p><strong>Total : {o.totalPrice} DT</strong></p>
          {o.status === 'en_attente' && (
            <button className="btn-danger" onClick={() => handleCancel(o._id)}>
              Annuler ma commande
            </button>
          )}
        </div>
      ))}
    </div>
  );
}