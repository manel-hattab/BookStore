import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const emptyBook = { title: '', author: '', description: '', price: '', stock: '', image: '', category: '' };

export default function BookForm() {
  const { id } = useParams(); // présent seulement en modification
  const [form, setForm] = useState(emptyBook);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/categories')
      .then((res) => setCategories(res.data))
      .catch(() => setError('Impossible de charger les catégories'));

    if (id) {
      api.get(`/books/${id}`)
        .then((res) => setForm({ ...emptyBook, ...res.data, category: res.data.category?._id || '' }))
        .catch(() => setError('Livre introuvable'));
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) await api.put(`/books/${id}`, form);
      else await api.post('/books', form);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur d'enregistrement");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{id ? 'Modifier le livre' : 'Nouveau livre'}</h2>
      {error && <p className="error">{error}</p>}
      <input name="title" placeholder="Titre" required value={form.title} onChange={handleChange} />
      <input name="author" placeholder="Auteur" required value={form.author} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <input name="price" type="number" min="0" step="0.001" placeholder="Prix" required value={form.price} onChange={handleChange} />
      <input name="stock" type="number" min="0" placeholder="Stock" required value={form.stock} onChange={handleChange} />
      <input name="image" placeholder="Lien de l'image" value={form.image} onChange={handleChange} />
      <select name="category" required value={form.category} onChange={handleChange}>
        <option value="">Choisir une catégorie</option>
        {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <button type="submit" className="btn-primary">Enregistrer</button>
    </form>
  );
}