import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { getImageUrl } from '../utils/imageUrl';

const HotelDetails = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [booking, setBooking] = useState({ checkInDate: '', checkOutDate: '', numberOfGuests: 2, numberOfRooms: 1 });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchHotel = async () => {
      const response = await api.get(`/hotels/${id}`);
      setHotel(response.data.hotel);
    };
    fetchHotel();
  }, [id]);

  const handleChange = (e) => setBooking({ ...booking, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login to book this hotel');
      return;
    }

    const numberOfRooms = Number(booking.numberOfRooms);
    const numberOfGuests = Number(booking.numberOfGuests);

    if (!booking.checkInDate || !booking.checkOutDate) {
      setError('Please select both check-in and check-out dates');
      return;
    }

    if (new Date(booking.checkInDate) >= new Date(booking.checkOutDate)) {
      setError('Check-out date must be after check-in date');
      return;
    }

    if (!Number.isFinite(numberOfRooms) || numberOfRooms <= 0) {
      setError('Please enter a valid number of rooms');
      return;
    }

    if (!Number.isFinite(numberOfGuests) || numberOfGuests <= 0) {
      setError('Please enter a valid number of guests');
      return;
    }

    try {
      const response = await api.post('/bookings', {
        hotelId: id,
        checkInDate: booking.checkInDate,
        checkOutDate: booking.checkOutDate,
        numberOfRooms,
        numberOfGuests
      });
      setSuccess(`Booking created successfully! ID: ${response.data.booking._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  if (!hotel) return <div className='container section'>Loading...</div>;

  const totalNights = booking.checkInDate && booking.checkOutDate ? Math.max(1, Math.ceil((new Date(booking.checkOutDate) - new Date(booking.checkInDate)) / 86400000)) : 0;
  const totalPrice = totalNights * hotel.pricePerNight * Number(booking.numberOfRooms || 1);

  return (
    <div className='container section'>
      <div className='hotel-detail'>
        <div className='gallery'>
          <img src={getImageUrl(hotel.images?.[0]) || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'} alt={hotel.hotelName} />
        </div>
        <div className='detail-content'>
          <p className='eyebrow'>Luxury Stay</p>
          <h1>{hotel.hotelName}</h1>
          <p>{hotel.location}</p>
          <div className='amenities'>{hotel.amenities?.map((amenity) => <span key={amenity}>{amenity}</span>)}</div>
          <p>{hotel.description}</p>
          <div className='detail-grid'>
            <div><strong>Address:</strong> {hotel.address}</div>
            <div><strong>City:</strong> {hotel.city}</div>
            <div><strong>State:</strong> {hotel.state}</div>
            <div><strong>Country:</strong> {hotel.country}</div>
            <div><strong>Available rooms:</strong> {hotel.availableRooms}</div>
            <div><strong>Price:</strong> ${hotel.pricePerNight}/night</div>
          </div>
        </div>
      </div>

      <div className='booking-panel'>
        <h3>Book this hotel</h3>
        {error && <div className='error-box'>{error}</div>}
        {success && <div className='success-box'>{success}</div>}
        <form className='booking-form' onSubmit={handleSubmit}>
          <label>
            Check-in Date
            <input type='date' name='checkInDate' value={booking.checkInDate} onChange={handleChange} />
          </label>

          <label>
            Check-out Date
            <input type='date' name='checkOutDate' value={booking.checkOutDate} onChange={handleChange} />
          </label>

          <label>
            Number of Guests
            <input type='number' name='numberOfGuests' min='1' value={booking.numberOfGuests} onChange={handleChange} />
          </label>

          <label>
            Number of Rooms
            <input type='number' name='numberOfRooms' min='1' value={booking.numberOfRooms} onChange={handleChange} />
          </label>

          <div className='summary-box'>
            <p>Total Nights: {totalNights}</p>
            <p>Total Price: ${totalPrice}</p>
          </div>
          <button type='submit' className='btn btn-primary'>Confirm Booking</button>
        </form>
      </div>
    </div>
  );
};

export default HotelDetails;
