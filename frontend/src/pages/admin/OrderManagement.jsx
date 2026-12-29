import { useState, useEffect } from 'react';
import api from '../../services/api';

const statuses = {
  en_attente: 'En attente',
  confirmee: 'Confirmée',
  expediee: 'Expédiée',
  livree: 'Livrée',
  annulee: 'Annulée'
};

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
    <div>
      <h2>Gestion des commandes</h2>
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Date</th><th>Client</th><th>Livres</th><th>Adresse</th><th>Total</th><th>Statut</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{new Date(o.createdAt).toLocaleDateString('fr-FR')}</td>
                <td>{o.user ? <>{o.user.name}<br /><span className="muted">{o.user.email}</span></> : 'Compte supprimé'}</td>
                <td>{o.items.map((i) => <div key={i._id}>{i.book?.title} x {i.quantity}</div>)}</td>
                <td>{o.deliveryAddress}</td>
                <td>{o.totalPrice} DT</td>
                <td>
                  <select value={o.status} disabled={o.status === 'annulee'}
                    onChange={(e) => changeStatus(o._id, e.target.value)}>
                    {Object.entries(statuses).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
