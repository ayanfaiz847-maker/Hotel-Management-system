import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const formatBookingStatus = (status) => {
  if (status === 'Confirmed') return 'Successful';
  return status;
};

const UserDashboard = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get('/bookings/my-bookings');
        setBookings(response.data.bookings);
      } catch (error) {
        console.error(error);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className='container section'>
      <div className='stats-grid'>
        <div className='stat-card'><h3>Total Bookings</h3><strong>{bookings.length}</strong></div>
        <div className='stat-card'><h3>Confirmed</h3><strong>{bookings.filter((b) => b.bookingStatus === 'Confirmed').length}</strong></div>
        <div className='stat-card'><h3>Pending</h3><strong>{bookings.filter((b) => b.bookingStatus === 'Pending').length}</strong></div>
      </div>

      <div className='table-wrapper'>
        <table>
          <thead>
            <tr><th>Hotel</th><th>Check-in</th><th>Check-out</th><th>Status</th><th>Price</th></tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.hotelId?.hotelName}</td>
                <td>{new Date(booking.checkInDate).toLocaleDateString()}</td>
                <td>{new Date(booking.checkOutDate).toLocaleDateString()}</td>
                <td>{formatBookingStatus(booking.bookingStatus)}</td>
                <td>${booking.totalPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Link to='/hotels' className='btn btn-primary'>Book another stay</Link>
    </div>
  );
};

export default UserDashboard;
