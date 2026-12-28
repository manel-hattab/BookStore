import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const res = await api.post('/users/login', { email, password });
      dispatch(loginSuccess(res.data));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur de connexion');
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Connexion</h2>
      {error && <p className="error">{error}</p>}
      <input type="email" placeholder="Email" required
        value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Mot de passe" required
        value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit" className="btn-primary">Se connecter</button>
      <p>Pas de compte ? <Link to="/register">Créer un compte</Link></p>
    </form>
  );
}