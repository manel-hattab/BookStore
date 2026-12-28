import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import BookForm from '../../components/BookForm';

export default function BookEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/books/${id}`)
      .then((res) => {
        const { title, author, description, price, stock, image, category } = res.data;
        setBook({
          title, author, price, stock,
          description: description || '',
          image: image || '',
          category: category?._id || ''
        });
      })
      .catch(() => setError('Livre introuvable'));
  }, [id]);

  const handleSave = async (form) => {
    await api.put(`/books/${id}`, form);
    navigate('/admin/books');
  };

  if (error) return <p className="error">{error}</p>;
  if (!book) return <p>Chargement...</p>;

  return <BookForm heading="Modifier le livre" initialBook={book} onSave={handleSave} />;
}
