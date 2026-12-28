import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Accueil from './pages/Accueil';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Register from './pages/Register';
import BookList from './pages/BookList';
import BookDetail from './pages/BookDetail';
import ProtectedRoute from './components/ProtectedRoute';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import BookForm from './pages/BookForm';
import CategoryManagement from './pages/CategoryManagement';
import OrderManagement from './pages/OrderManagement';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="books" element={<BookList />} />
        <Route path="books/:id" element={<BookDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
        <Route path="admin/books/new" element={<ProtectedRoute adminOnly><BookForm /></ProtectedRoute>} />
        <Route path="admin/books/:id/edit" element={<ProtectedRoute adminOnly><BookForm /></ProtectedRoute>} />
        <Route path="admin/categories" element={<ProtectedRoute adminOnly><CategoryManagement /></ProtectedRoute>} />
        <Route path="admin/orders" element={<ProtectedRoute adminOnly><OrderManagement /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}