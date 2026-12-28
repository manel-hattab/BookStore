import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <div className="card">
      {book.image
        ? <img className="cover" src={book.image} alt={book.title} />
        : <div className="cover cover-empty">{book.title}</div>}
      <span className="badge">{book.category?.name}</span>
      <h3>{book.title}</h3>
      <p className="author">{book.author}</p>
      <p className="price">{book.price} DT</p>
      <Link to={`/books/${book._id}`} className="btn-primary">Voir le détail</Link>
    </div>
  );
}
