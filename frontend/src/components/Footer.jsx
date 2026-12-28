import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="logo">Book<span>Store</span></p>
      <p>Votre univers de lecture, à portée de clic.</p>
      <nav className="footer-links">
        <Link to="/about">À propos</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <div className="footer-bottom">
        <p>©2026 BookStore. Tous droits réservés.</p>
      </div>
    </footer>
  );
}