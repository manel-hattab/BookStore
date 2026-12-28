import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/books'), api.get('/categories'), api.get('/orders'), api.get('/users')])
      .then(([books, categories, orders, users]) => setData({
        books: books.data,
        categories: categories.data,
        orders: orders.data,
        users: users.data
      }))
      .catch(() => setError('Impossible de charger les statistiques'));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Chargement...</p>;

  const revenue = data.orders
    .filter((o) => o.status !== 'annulee')
    .reduce((sum, o) => sum + o.totalPrice, 0);
  const lowStock = data.books.filter((b) => b.stock <= 3);

  const stats = [
    { label: 'Livres', value: data.books.length },
    { label: 'Catégories', value: data.categories.length },
    { label: 'Commandes', value: data.orders.length },
    { label: 'Utilisateurs', value: data.users.length },
    { label: 'Total des ventes', value: `${revenue} DT` }
  ];

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="stats">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <p className="muted">{s.label}</p>
            <p className="stat-value">{s.value}</p>
          </div>
        ))}
      </div>

      <h3>Stock faible (3 ou moins)</h3>
      {lowStock.length === 0 ? <p className="muted">Aucun livre.</p> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Titre</th><th>Stock</th><th></th></tr></thead>
            <tbody>
              {lowStock.map((b) => (
                <tr key={b._id}>
                  <td>{b.title}</td>
                  <td>{b.stock}</td>
                  <td><Link to={`/admin/books/${b._id}/edit`}>Modifier</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
