import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function BookDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .catch(() => setBook(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Chargement...</p>;
  if (!book) return <p className="error">Livre introuvable</p>;

  return (
    <article className="card">
      <span className="badge">{book.category?.name}</span>
      <h1>{book.title}</h1>
      <p>Par {book.author}</p>
      <p>{book.description}</p>
      <p><strong>{book.price} DT</strong></p>
      <p>{book.stock > 0 ? `En stock : ${book.stock}` : 'Rupture de stock'}</p>
      <button className="btn-primary" disabled={book.stock === 0}
  onClick={() => dispatch(addToCart(book))}>
  Ajouter au panier
</button>
      <Link to="/books">Retour à la liste</Link>
    </article>
  );
}