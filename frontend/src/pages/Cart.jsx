import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setQuantity, removeFromCart } from '../redux/cartSlice';

function QuantityInput({ item }) {
  const dispatch = useDispatch();
  const [value, setValue] = useState(String(item.quantity)); // texte affiché

  const handleChange = (e) => {
    const text = e.target.value;
    setValue(text);

    const number = Number(text);
    if (Number.isInteger(number) && number >= 1) {
      const quantity = Math.min(number, item.stock);
      dispatch(setQuantity({ _id: item._id, quantity }));
      if (number > item.stock) setValue(String(quantity));
    }
  };

  return (
    <input type="number" min="1" max={item.stock} value={value}
      onChange={handleChange}
      onBlur={() => setValue(String(item.quantity))} />
  );
}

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
          <QuantityInput item={i} />
          <p className="muted">Stock disponible : {i.stock}</p>
          <button onClick={() => dispatch(removeFromCart(i._id))}>Retirer</button>
        </div>
      ))}
      <p><strong>Total : {total} DT</strong></p>
      <Link to="/checkout" className="btn-primary">Commander</Link>
    </div>
  );
}