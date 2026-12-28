import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/books')
      .then((res) => setBooks(res.data))
      .catch(() => setError('Impossible de charger les livres'));
  }, []);

  const handleDelete = async (book) => {
    if (!window.confirm(`Supprimer « ${book.title} » ?`)) return;
    try {
      setError('');
      await api.delete(`/books/${book._id}`);
      setBooks(books.filter((b) => b._id !== book._id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de suppression');
    }
  };

  const filtered = books.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <h2>Gestion des livres</h2>
        <Link to="/admin/books/new" className="btn-primary">+ Ajouter un livre</Link>
      </div>
      {error && <p className="error">{error}</p>}
      <input placeholder="Rechercher un titre" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Titre</th><th>Auteur</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b._id}>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td><span className="badge">{b.category?.name}</span></td>
                <td>{b.price} DT</td>
                <td>{b.stock}</td>
                <td className="actions">
                  <Link to={`/admin/books/${b._id}/edit`}>Modifier</Link>
                  <button className="btn-danger" onClick={() => handleDelete(b)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
