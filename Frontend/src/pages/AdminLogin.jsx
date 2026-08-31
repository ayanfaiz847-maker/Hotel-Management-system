import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(form);
      if (response.user.role !== 'admin') {
        setError('This account is not authorized for admin access');
        return;
      }
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Admin login failed');
    }
  };

  return (
    <div className='auth-page'>
      <div className='auth-box'>
        <h2>Admin Login</h2>
        {error && <div className='error-box'>{error}</div>}
        <form onSubmit={handleSubmit} className='auth-form'>
          <input type='email' placeholder='Admin email' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type='password' placeholder='Admin password' value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className='btn btn-primary' type='submit'>Admin Login</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
