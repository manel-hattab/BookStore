import { useState, useEffect } from 'react';
import api from '../services/api';
import BookCard from '../components/BookCard';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/books'), api.get('/categories')])
      .then(([booksRes, categoriesRes]) => {
        setBooks(booksRes.data);
        setCategories(categoriesRes.data);
      })
      .catch(() => setError('Impossible de charger les livres'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="error">{error}</p>;

  const filtered = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === '' || book.category?._id === category)
  );

  return (
    <div>
      <h2>Livres ({filtered.length})</h2>
      <div className="form" style={{ margin: '16px 0' }}>
        <input placeholder="Rechercher un titre"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="card-grid">
        {filtered.map((book) => <BookCard key={book._id} book={book} />)}
      </div>
    </div>
  );
}