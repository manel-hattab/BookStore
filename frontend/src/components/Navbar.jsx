import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const count = useSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">Book<span>Store</span></Link>
        <nav>
          <NavLink to="/" end className="nav-link">Accueil</NavLink>
          <NavLink to="/books" className="nav-link">Livres</NavLink>
          <NavLink to="/cart" className="nav-link">Panier ({count})</NavLink>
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