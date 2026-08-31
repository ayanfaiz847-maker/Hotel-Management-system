import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin-login');
  };

  return (
    <div className='dashboard-shell'>
      <aside className='sidebar'>
        <div className='brand'>StayEase Admin</div>
        <nav className='sidebar-menu'>
          <NavLink to='/admin'>Dashboard</NavLink>
          <NavLink to='/admin/hotels'>Hotels</NavLink>
          <NavLink to='/admin/add-hotel'>Add Hotel</NavLink>
          <NavLink to='/admin/users'>Users</NavLink>
          <NavLink to='/admin/bookings'>Bookings</NavLink>
          <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
        </nav>
      </aside>

      <main className='content-panel'>
        <header className='topbar'>
          <span>Admin: {user?.name || 'Administrator'}</span>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
