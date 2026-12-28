import { useState, useEffect } from 'react';
import api from '../services/api';

export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const load = () =>
    api.get('/categories')
      .then((res) => setCategories(res.data))
      .catch(() => setError('Impossible de charger les catégories'));

  useEffect(() => { load(); }, []);

  const reset = () => { setName(''); setEditId(null); setError(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await api.put(`/categories/${editId}`, { name });
      else await api.post('/categories', { name });
      reset();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette catégorie ?')) return;
    try {
      await api.delete(`/categories/${id}`);
      reset();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <div className="form">
      <h2>Catégories</h2>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Nom" required value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit" className="btn-primary">{editId ? 'Modifier' : 'Ajouter'}</button>
      </form>
      {categories.map((c) => (
        <div key={c._id} className="card">
          <p>{c.name}</p>
          <button onClick={() => { setEditId(c._id); setName(c.name); }}>Modifier</button>{' '}
          <button onClick={() => handleDelete(c._id)}>Supprimer</button>
        </div>
      ))}
    </div>
  );
}