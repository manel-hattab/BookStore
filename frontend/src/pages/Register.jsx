import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const res = await api.post('/users/register', form);
      dispatch(loginSuccess(res.data));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur d'inscription");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Créer un compte</h2>
      {error && <p className="error">{error}</p>}
      <input name="name" placeholder="Nom" required
        value={form.name} onChange={handleChange} />
      <input name="email" type="email" placeholder="Email" required
        value={form.email} onChange={handleChange} />
      <input name="password" type="password" placeholder="Mot de passe" required minLength={6}
        value={form.password} onChange={handleChange} />
      <button type="submit" className="btn-primary">S'inscrire</button>
      <p>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
    </form>
  );
}