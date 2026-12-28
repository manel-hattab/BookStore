import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header style={{ background: '#1e3a8a', color: 'white', padding: '14px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>BookStore</strong>
        <nav style={{ display: 'flex', gap: '8px' }}>
          <NavLink to="/" end className="nav-link">Accueil</NavLink>
          <NavLink to="/books" className="nav-link">Livres</NavLink>
          <NavLink to="/cart" className="nav-link">Panier</NavLink>
        {user && <NavLink to="/orders" className="nav-link">Mes commandes</NavLink>}
        {user && <NavLink to="/profile" className="nav-link">Profil</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin" className="nav-link">Admin</NavLink>}
          {user ? (
            <button onClick={handleLogout}>Déconnexion ({user.name})</button>
          ) : (
            <NavLink to="/login" className="nav-link">Connexion</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}