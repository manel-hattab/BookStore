import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setQuantity, removeFromCart } from '../redux/cartSlice';

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (items.length === 0) return <p>Votre panier est vide. <Link to="/books">Voir les livres</Link></p>;

  return (
    <div className="form">
      <h2>Mon panier</h2>
      {items.map((i) => (
        <div key={i._id} className="card">
          <h3>{i.title}</h3>
          <p>{i.price} DT</p>
          <input type="number" min="1" max={i.stock} value={i.quantity}
            onChange={(e) => dispatch(setQuantity({ _id: i._id, quantity: Number(e.target.value) }))} />
          <button onClick={() => dispatch(removeFromCart(i._id))}>Retirer</button>
        </div>
      ))}
      <p><strong>Total : {total} DT</strong></p>
      <Link to="/checkout" className="btn-primary">Commander</Link>
    </div>
  );
}