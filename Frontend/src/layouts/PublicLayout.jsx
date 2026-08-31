import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <header className='navbar'>
        <div className='container nav-inner'>
          <Link to='/' className='brand'>StayEase</Link>
          <nav className='nav-links'>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/hotels'>Hotels</NavLink>
            {user ? (
              <>
                {user.role === 'admin' ? <NavLink to='/admin'>Admin</NavLink> : <NavLink to='/user'>Dashboard</NavLink>}
                <button className='btn btn-light' onClick={logout}>Logout</button>
              </>
            ) : (
              <>
                <NavLink to='/login'>Login</NavLink>
                <NavLink to='/register'>Register</NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default PublicLayout;
