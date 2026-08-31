import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(form);
      if (response.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className='auth-page'>
      <div className='auth-box'>
        <h2>Login</h2>
        {error && <div className='error-box'>{error}</div>}
        <form onSubmit={handleSubmit} className='auth-form'>
          <input type='email' placeholder='Email' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type='password' placeholder='Password' value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className='btn btn-primary' type='submit'>Login</button>
        </form>
        <p>Need an account? <Link to='/register'>Register</Link></p>
      </div>
    </div>
  );
};

export default Login;
