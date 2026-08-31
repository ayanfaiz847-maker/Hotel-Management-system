import { useEffect, useState } from 'react';
import api from '../api/axios';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const response = await api.get('/admin/users');
    setUsers(response.data.users);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    fetchUsers();
  };

  return (
    <div className='container section'>
      <h2>Manage Users</h2>
      <div className='table-wrapper'>
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phoneNumber || '-'}</td>
                <td>{user.role}</td>
                <td>
                  {user.role !== 'admin' && (
                    <button className='btn btn-danger small' onClick={() => deleteUser(user._id)}>Delete</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
