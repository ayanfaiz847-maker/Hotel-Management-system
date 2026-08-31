import { useEffect, useState } from 'react';
import api from '../api/axios';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: '', phoneNumber: '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      const response = await api.get('/users/profile');
      setUser(response.data.user);
      setForm({ name: response.data.user.name, phoneNumber: response.data.user.phoneNumber || '' });
    };
    fetchProfile();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    const response = await api.put('/users/profile', form);
    setUser(response.data.user);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    await api.put('/users/change-password', passwordForm);
    setPasswordForm({ currentPassword: '', newPassword: '' });
  };

  if (!user) return <div className='container section'>Loading profile...</div>;

  return (
    <div className='container section'>
      <div className='profile-grid'>
        <div className='card'>
          <h3>Profile</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <form onSubmit={handleProfileUpdate} className='auth-form'>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder='Name' />
            <input value={form.phoneNumber} onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })} placeholder='Phone number' />
            <button type='submit' className='btn btn-primary'>Update profile</button>
          </form>
        </div>

        <div className='card'>
          <h3>Change password</h3>
          <form onSubmit={handlePasswordChange} className='auth-form'>
            <input type='password' value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} placeholder='Current password' />
            <input type='password' value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} placeholder='New password' />
            <button type='submit' className='btn btn-primary'>Change password</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
