import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  const user = useSelector((state) => state.auth.user);

  // L'admin n'utilise pas la boutique
  if (user?.role === 'admin') return <Navigate to="/admin" replace />;

  return (
    <>
      <Navbar />
      <main className="container page">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
