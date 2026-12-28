import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <div className="card">
      {book.image && <img src={book.image} alt={book.title} style={{ width: '100%' }} />}
      <span className="badge">{book.category?.name}</span>
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p><strong>{book.price} DT</strong></p>
      <Link to={`/books/${book._id}`}>Voir le détail</Link>
    </div>
  );
}