import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const UserLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className='dashboard-shell'>
      <aside className='sidebar'>
        <div className='brand'>StayEase</div>
        <nav className='sidebar-menu'>
          <NavLink to='/user'>Dashboard</NavLink>
          <NavLink to='/user/my-bookings'>My Bookings</NavLink>
          <NavLink to='/user/profile'>Profile</NavLink>
          <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
        </nav>
      </aside>

      <main className='content-panel'>
        <header className='topbar'>
          <span>Welcome, {user.name}</span>
          <Link to='/' className='btn btn-light'>Browse hotels</Link>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default UserLayout;
