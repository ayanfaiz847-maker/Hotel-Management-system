import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { getImageUrl } from '../utils/imageUrl';

const ManageHotels = () => {
  const [hotels, setHotels] = useState([]);

  const fetchHotels = async () => {
    const response = await api.get('/hotels');
    setHotels(response.data.hotels);
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const deleteHotel = async (id) => {
    await api.delete(`/hotels/${id}`);
    fetchHotels();
  };

  return (
    <div className='container section'>
      <div className='section-heading'>
        <h2>Manage Hotels</h2>
        <Link to='/admin/add-hotel' className='btn btn-primary'>Add Hotel</Link>
      </div>

      <div className='table-wrapper'>
        <table>
          <thead>
            <tr>
              <th>Image</th><th>Name</th><th>City</th><th>Price</th><th>Rooms</th><th>Available</th><th>Rating</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {hotels.map((hotel) => (
              <tr key={hotel._id}>
                <td><img src={getImageUrl(hotel.images?.[0]) || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'} alt={hotel.hotelName} className='table-image' /></td>
                <td>{hotel.hotelName}</td>
                <td>{hotel.city}</td>
                <td>${hotel.pricePerNight}</td>
                <td>{hotel.numberOfRooms}</td>
                <td>{hotel.availableRooms}</td>
                <td>{hotel.rating}</td>
                <td>
                  <div className='actions-inline'>
                    <Link to={`/hotel/${hotel._id}`} className='btn btn-secondary small'>View</Link>
                    <Link to={`/admin/edit-hotel/${hotel._id}`} className='btn btn-primary small'>Edit</Link>
                    <button className='btn btn-danger small' onClick={() => deleteHotel(hotel._id)}>Delete</button>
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

export default ManageHotels;
