import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import Hotels from './pages/Hotels';
import HotelDetails from './pages/HotelDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import MyBookings from './pages/MyBookings';
import BookingDetails from './pages/BookingDetails';
import Profile from './pages/Profile';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ManageHotels from './pages/ManageHotels';
import AddHotel from './pages/AddHotel';
import EditHotel from './pages/EditHotel';
import ManageUsers from './pages/ManageUsers';
import ManageBookings from './pages/ManageBookings';
import { AuthProvider, useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, token } = useAuth();
  const isAuthenticated = Boolean(token && user);

  if (!isAuthenticated) return <Navigate to={adminOnly ? '/admin-login' : '/login'} replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to='/' replace />;
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path='hotels' element={<Hotels />} />
        <Route path='hotel/:id' element={<HotelDetails />} />
        <Route path='login' element={<Login />} />
        <Route path='register' element={<Register />} />
      </Route>

      <Route path='/admin-login' element={<AdminLogin />} />

      <Route path='/user' element={<ProtectedRoute><UserLayout /></ProtectedRoute>}>
        <Route index element={<UserDashboard />} />
        <Route path='my-bookings' element={<MyBookings />} />
        <Route path='booking/:id' element={<BookingDetails />} />
        <Route path='profile' element={<Profile />} />
      </Route>

      <Route path='/admin' element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path='hotels' element={<ManageHotels />} />
        <Route path='add-hotel' element={<AddHotel />} />
        <Route path='edit-hotel/:id' element={<EditHotel />} />
        <Route path='users' element={<ManageUsers />} />
        <Route path='bookings' element={<ManageBookings />} />
      </Route>

      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  );
};

const App = () => (
  <AuthProvider>
    <AppRoutes />
  </AuthProvider>
);

export default App;
