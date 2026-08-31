import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

const formatBookingStatus = (status) => {
  if (status === 'Confirmed') return 'Successful';
  return status;
};

const BookingDetails = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const fetchBooking = async () => {
      const response = await api.get(`/bookings/${id}`);
      setBooking(response.data.booking);
    };
    fetchBooking();
  }, [id]);

  if (!booking) return <div className='container section'>Loading...</div>;

  return (
    <div className='container section'>
      <h2>Booking Details</h2>
      <div className='booking-details'>
        <p><strong>Booking ID:</strong> {booking._id}</p>
        <p><strong>Hotel:</strong> {booking.hotelId?.hotelName}</p>
        <p><strong>Check-in:</strong> {new Date(booking.checkInDate).toLocaleDateString()}</p>
        <p><strong>Check-out:</strong> {new Date(booking.checkOutDate).toLocaleDateString()}</p>
        <p><strong>Guests:</strong> {booking.numberOfGuests}</p>
        <p><strong>Rooms:</strong> {booking.numberOfRooms}</p>
        <p><strong>Total Nights:</strong> {booking.totalNights}</p>
        <p><strong>Total Price:</strong> ${booking.totalPrice}</p>
        <p><strong>Status:</strong> {formatBookingStatus(booking.bookingStatus)}</p>
      </div>
    </div>
  );
};

export default BookingDetails;
