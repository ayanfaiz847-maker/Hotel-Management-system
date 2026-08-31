import { useEffect, useState } from 'react';
import api from '../api/axios';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const response = await api.get('/admin/bookings');
    setBookings(response.data.bookings);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/admin/bookings/${id}/status`, { status });
    fetchBookings();
  };

  const deleteBooking = async (id) => {
    await api.delete(`/admin/bookings/${id}`);
    fetchBookings();
  };

  return (
    <div className='container section'>
      <h2>Manage Bookings</h2>
      <div className='table-wrapper'>
        <table>
          <thead>
            <tr>
              <th>ID</th><th>User</th><th>Hotel</th><th>Guests</th><th>Rooms</th><th>Total</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking._id.slice(0, 8)}</td>
                <td>{booking.userId?.name}</td>
                <td>{booking.hotelId?.hotelName}</td>
                <td>{booking.numberOfGuests}</td>
                <td>{booking.numberOfRooms}</td>
                <td>${booking.totalPrice}</td>
                <td>{booking.bookingStatus}</td>
                <td>
                  <div className='actions-inline'>
                    <select value={booking.bookingStatus} onChange={(e) => updateStatus(booking._id, e.target.value)}>
                      <option value='Pending'>Pending</option>
                      <option value='Confirmed'>Confirmed</option>
                      <option value='Cancelled'>Cancelled</option>
                      <option value='Completed'>Completed</option>
                    </select>
                    <button className='btn btn-danger small' onClick={() => deleteBooking(booking._id)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBookings;
