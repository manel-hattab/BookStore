import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../../services/api';

export default function UserManagement() {
  const me = useSelector((state) => state.auth.user);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/users')
      .then((res) => setUsers(res.data))
      .catch(() => setError('Impossible de charger les utilisateurs'));
  }, []);

  const changeRole = async (id, role) => {
    try {
      setError('');
      await api.put(`/users/${id}/role`, { role });
      setUsers(users.map((u) => (u._id === id ? { ...u, role } : u)));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Supprimer « ${user.name} » ?`)) return;
    try {
      setError('');
      await api.delete(`/users/${user._id}`);
      setUsers(users.filter((u) => u._id !== user._id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <div>
      <h2>Gestion des utilisateurs</h2>
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <select value={u.role} disabled={u._id === me._id}
                    onChange={(e) => changeRole(u._id, e.target.value)}>
                    <option value="user">Client</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td>
                  {u._id === me._id
                    ? <span className="muted">Vous</span>
                    : <button className="btn-danger" onClick={() => handleDelete(u)}>Supprimer</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
