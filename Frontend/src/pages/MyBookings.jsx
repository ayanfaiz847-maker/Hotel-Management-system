import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const formatBookingStatus = (status) => {
  if (status === 'Confirmed') return 'Successful';
  return status;
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const response = await api.get('/bookings/my-bookings');
      setBookings(response.data.bookings);
    };
    fetchBookings();
  }, []);

  const cancelBooking = async (id) => {
    try {
      await api.put(`/bookings/${id}/cancel`);
      setBookings((prev) => prev.map((booking) => booking._id === id ? { ...booking, bookingStatus: 'Cancelled' } : booking));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className='container section'>
      <h2>My Bookings</h2>
      <div className='bookings-grid'>
        {bookings.map((booking) => (
          <div className='booking-card' key={booking._id}>
            <h3>{booking.hotelId?.hotelName}</h3>
            <p>Check-in: {new Date(booking.checkInDate).toLocaleDateString()}</p>
            <p>Check-out: {new Date(booking.checkOutDate).toLocaleDateString()}</p>
            <p>Guests: {booking.numberOfGuests}</p>
            <p>Rooms: {booking.numberOfRooms}</p>
            <p>Total: ${booking.totalPrice}</p>
            <p>Status: {formatBookingStatus(booking.bookingStatus)}</p>
            <div className='actions-inline'>
              <Link to={`/user/booking/${booking._id}`} className='btn btn-secondary small'>View Details</Link>
              {booking.bookingStatus !== 'Cancelled' && booking.bookingStatus !== 'Completed' && (
                <button className='btn btn-danger small' onClick={() => cancelBooking(booking._id)}>Cancel</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
