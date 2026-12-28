import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import BookForm from '../../components/BookForm';

export default function BookCreate() {
  const navigate = useNavigate();

  const handleSave = async (book) => {
    await api.post('/books', book);
    navigate('/admin/books');
  };

  return <BookForm heading="Ajouter un livre" onSave={handleSave} />;
}
