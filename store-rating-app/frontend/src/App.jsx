import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import StoreList from './pages/StoreList';
import OwnerDashboard from './pages/OwnerDashboard';
import ChangePassword from './pages/ChangePassword';
import UserDetails from './pages/UserDetails';
import { useAuth } from './context/AuthContext';
function Home() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin" replace />;
  if (user.role === 'owner') return <Navigate to="/owner" replace />;
  return <Navigate to="/stores" replace />;
}
export default function App() {
  return <><Navbar /><Routes><Route path="/" element={<Home />} /><Route path="/login" element={<Login />} /><Route path="/signup" element={<Signup />} /><Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} /><Route path="/stores" element={<ProtectedRoute roles={['user']}><StoreList /></ProtectedRoute>} /><Route path="/owner" element={<ProtectedRoute roles={['owner']}><OwnerDashboard /></ProtectedRoute>} /><Route path="/password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} /><Route path="/users/:id" element={<ProtectedRoute roles={['admin']}><UserDetails /></ProtectedRoute>} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></>;
}
