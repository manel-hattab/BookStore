import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import BookCard from '../components/BookCard';

export default function Accueil() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/books')
      .then((res) => setBooks(res.data.slice(-4).reverse())) // les 4 derniers
      .catch(() => setError('API inaccessible'));
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Votre prochaine lecture commence ici</h1>
        <p>Choisissez vos livres et recevez-les chez vous.</p>
        <Link to="/books" className="btn-primary btn-accent">Découvrir le catalogue</Link>
      </section>

      <h2 style={{ marginTop: '40px' }}>Nouveautés</h2>
      {error && <p className="error">{error}</p>}
      <div className="card-grid">
        {books.map((book) => <BookCard key={book._id} book={book} />)}
      </div>
    </div>
  );
}
