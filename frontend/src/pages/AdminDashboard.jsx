import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/books')
      .then((res) => setBooks(res.data))
      .catch(() => setError('Impossible de charger les livres'));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce livre ?')) return;
    try {
      await api.delete(`/books/${id}`);
      setBooks(books.filter((b) => b._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de suppression');
    }
  };

  return (
    <div>
      <h2>Administration</h2>
      <p style={{ margin: '12px 0', display: 'flex', gap: '12px' }}>
        <Link to="/admin/books/new" className="btn-primary">+ Livre</Link>
        <Link to="/admin/categories" className="btn-primary">Catégories</Link>
        <Link to="/admin/orders" className="btn-primary">Commandes</Link>
      </p>
      {error && <p className="error">{error}</p>}
      <div className="card-grid">
        {books.map((b) => (
          <div key={b._id} className="card">
            <h3>{b.title}</h3>
            <p>{b.price} DT, stock : {b.stock}</p>
            <Link to={`/admin/books/${b._id}/edit`}>Modifier</Link>{' '}
            <button onClick={() => handleDelete(b._id)}>Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}