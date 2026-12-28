import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import api from '../services/api';
import { addToCart } from '../redux/cartSlice';

export default function BookDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const inCart = useSelector((state) =>
    state.cart.items.find((i) => i._id === id)?.quantity || 0);

  useEffect(() => {
    api.get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .catch(() => setBook(null))
      .finally(() => setLoading(false));
  }, [id]);

  // Le message disparaît après 3 secondes
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  if (loading) return <p>Chargement...</p>;
  if (!book) return <p className="error">Livre introuvable</p>;

  const handleAdd = () => {
    if (inCart >= book.stock) {
      setMessage('Stock maximum déjà dans votre panier');
      return;
    }
    dispatch(addToCart(book));
    setMessage('Le livre a bien été ajouté au panier');
  };

  return (
    <article className="card">
      <span className="badge">{book.category?.name}</span>
      <h1>{book.title}</h1>
      <p>Par {book.author}</p>
      <p>{book.description}</p>
      <p><strong>{book.price} DT</strong></p>
      <p>{book.stock > 0 ? `En stock : ${book.stock}` : 'Rupture de stock'}</p>
      {message && (
        <p className="success">{message}. <Link to="/cart">Voir le panier ({inCart})</Link></p>
      )}
      <button className="btn-primary" disabled={book.stock === 0} onClick={handleAdd}>
        Ajouter au panier
      </button>
      <Link to="/books">Retour à la liste</Link>
    </article>
  );
}