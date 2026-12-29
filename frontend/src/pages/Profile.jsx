import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import api from '../services/api';

const toForm = (data) => ({
  phone: data?.phone || '',
  address: data?.address || '',
  image: data?.image || ''
});

export default function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [profile, setProfile] = useState(toForm(null)); // données enregistrées
  const [form, setForm] = useState(toForm(null));       // données en cours de saisie
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/profile')
      .then((res) => setProfile(toForm(res.data)))
      .catch(() => setError('Impossible de charger le profil'));
  }, []);

  const startEditing = () => {
    setForm(profile);
    setMessage('');
    setError('');
    setEditing(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/profile', form);
      setProfile(toForm(res.data));
      setEditing(false); // retour à l'affichage du profil
      setError('');
      setMessage('Votre profil a bien été enregistré');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

const handleDelete = async () => {
  if (!window.confirm('Supprimer définitivement votre compte ?')) return;
  try {
    await api.delete('/users/me');
    dispatch(logout());
    window.location.assign('/');
  } catch (err) {
    setMessage('');
    setError(err.response?.data?.message || 'Erreur de suppression');
  }
};

  if (editing) {
    return (
      <form className="form" onSubmit={handleSubmit}>
        <h2>Modifier mon profil</h2>
        {error && <p className="error">{error}</p>}
        <input name="phone" placeholder="Téléphone (8 chiffres)" value={form.phone} onChange={handleChange} />
        <input name="address" placeholder="Adresse" value={form.address} onChange={handleChange} />
        <input name="image" placeholder="Lien de la photo" value={form.image} onChange={handleChange} />
        <button type="submit" className="btn-primary">Enregistrer</button>
        <button type="button" onClick={() => { setEditing(false); setError(''); }}>Annuler</button>
      </form>
    );
  }

  return (
    <div className="form">
      <h2>Mon profil</h2>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      <div className="card">
        {profile.image && <img className="avatar" src={profile.image} alt={user.name} />}
        <p><strong>Nom :</strong> {user.name}</p>
        <p><strong>Email :</strong> {user.email}</p>
        <p><strong>Téléphone :</strong> {profile.phone || 'Non renseigné'}</p>
        <p><strong>Adresse :</strong> {profile.address || 'Non renseignée'}</p>
      </div>
      <button className="btn-primary" onClick={startEditing}>Modifier</button>
      {(profile.phone || profile.address || profile.image) && (
<button className="btn-danger" onClick={handleDelete}>Supprimer mon compte</button>)}
    </div>
  );
}