import { useState, useEffect } from 'react';
import api from '../../services/api';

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

  const handleDelete = async (category) => {
    if (!window.confirm(`Supprimer « ${category.name} » ?`)) return;
    try {
      await api.delete(`/categories/${category._id}`);
      reset();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <div>
      <h2>Gestion des catégories</h2>
      {error && <p className="error">{error}</p>}
      <form className="inline-form" onSubmit={handleSubmit}>
        <input placeholder="Nom de la catégorie" required value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit" className="btn-primary">{editId ? 'Modifier' : 'Ajouter'}</button>
        {editId && <button type="button" onClick={reset}>Annuler</button>}
      </form>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Nom</th><th>Actions</th></tr></thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c._id}>
                <td>{c.name}</td>
                <td className="actions">
                  <button onClick={() => { setEditId(c._id); setName(c.name); }}>Modifier</button>
                  <button className="btn-danger" onClick={() => handleDelete(c)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
