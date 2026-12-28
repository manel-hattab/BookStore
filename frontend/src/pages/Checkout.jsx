import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import api from '../services/api';
import { clearCart } from '../redux/cartSlice';

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/orders', {
        items: items.map((i) => ({ book: i._id, quantity: i.quantity })),
        deliveryAddress: address
      });
      dispatch(clearCart());
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de commande');
    }
  };

  if (items.length === 0) return <p>Votre panier est vide. <Link to="/books">Voir les livres</Link></p>;

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Livraison</h2>
      {error && <p className="error">{error}</p>}
      <textarea placeholder="Adresse de livraison" required
        value={address} onChange={(e) => setAddress(e.target.value)} />
      <button type="submit" className="btn-primary">Confirmer la commande</button>
    </form>
  );
}