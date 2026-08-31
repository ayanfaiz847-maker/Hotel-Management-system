import { useEffect, useState } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalHotels: 0,
    totalUsers: 0,
    totalBookings: 0,
    activeBookings: 0,
    cancelledBookings: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      const response = await api.get('/admin/dashboard');
      setStats(response.data.stats);
    };
    fetchStats();
  }, []);

  return (
    <div className='container section'>
      <h2>Admin Dashboard</h2>
      <div className='stats-grid'>
        <div className='stat-card'><h3>Total Hotels</h3><strong>{stats.totalHotels}</strong></div>
        <div className='stat-card'><h3>Total Users</h3><strong>{stats.totalUsers}</strong></div>
        <div className='stat-card'><h3>Total Bookings</h3><strong>{stats.totalBookings}</strong></div>
        <div className='stat-card'><h3>Active Bookings</h3><strong>{stats.activeBookings}</strong></div>
        <div className='stat-card'><h3>Cancelled Bookings</h3><strong>{stats.cancelledBookings}</strong></div>
        <div className='stat-card'><h3>Total Revenue</h3><strong>${stats.totalRevenue}</strong></div>
      </div>
    </div>
  );
};

export default AdminDashboard;
