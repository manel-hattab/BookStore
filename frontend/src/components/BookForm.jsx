import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const emptyBook = { title: '', author: '', description: '', price: '', stock: '', image: '', category: '' };

// Formulaire partagé par BookCreate et BookEdit
export default function BookForm({ heading, initialBook = emptyBook, onSave }) {
  const [form, setForm] = useState(initialBook);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/categories')
      .then((res) => setCategories(res.data))
      .catch(() => setError('Impossible de charger les catégories'));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await onSave(form);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur d'enregistrement");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{heading}</h2>
      {error && <p className="error">{error}</p>}
      <label>Titre
        <input name="title" required value={form.title} onChange={handleChange} />
      </label>
      <label>Auteur
        <input name="author" required value={form.author} onChange={handleChange} />
      </label>
      <label>Description
        <textarea name="description" value={form.description} onChange={handleChange} />
      </label>
      <label>Prix (DT)
        <input name="price" type="number" min="0" step="0.001" required value={form.price} onChange={handleChange} />
      </label>
      <label>Stock
        <input name="stock" type="number" min="0" required value={form.stock} onChange={handleChange} />
      </label>
      <label>Lien de l'image
        <input name="image" value={form.image} onChange={handleChange} />
      </label>
      <label>Catégorie
        <select name="category" required value={form.category} onChange={handleChange}>
          <option value="">Choisir une catégorie</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </label>
      <button type="submit" className="btn-primary">Enregistrer</button>
      <Link to="/admin/books">Annuler</Link>
    </form>
  );
}
