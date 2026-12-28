import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/books', label: 'Gestion des livres' },
  { to: '/admin/categories', label: 'Gestion des catégories' },
  { to: '/admin/orders', label: 'Gestion des commandes' },
  { to: '/admin/users', label: 'Gestion des utilisateurs' }
];

export default function AdminLayout() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="admin">
      <aside className="sidebar">
        <p className="logo">Book<span>Store</span></p>
        <p className="muted">{user.name} (admin)</p>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/admin'} className="nav-link">
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button onClick={handleLogout}>Déconnexion</button>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
