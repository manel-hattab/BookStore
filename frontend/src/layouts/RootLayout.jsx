import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '28px 16px', minHeight: '75vh' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}