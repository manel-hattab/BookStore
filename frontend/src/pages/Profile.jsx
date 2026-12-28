import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Profile() {
  const [form, setForm] = useState({ phone: '', address: '', image: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/profile')
      .then((res) => setForm({
        phone: res.data?.phone || '',
        address: res.data?.address || '',
        image: res.data?.image || ''
      }))
      .catch(() => setMessage('Impossible de charger le profil'));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/profile', form);
      setMessage('Profil enregistré');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Mon profil</h2>
      {message && <p>{message}</p>}
      <input name="phone" placeholder="Téléphone (8 chiffres)" value={form.phone} onChange={handleChange} />
      <input name="address" placeholder="Adresse" value={form.address} onChange={handleChange} />
      <input name="image" placeholder="Lien de la photo" value={form.image} onChange={handleChange} />
      <button type="submit" className="btn-primary">Enregistrer</button>
    </form>
  );
}