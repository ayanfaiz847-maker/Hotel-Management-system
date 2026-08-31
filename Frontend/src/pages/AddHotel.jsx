import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const AddHotel = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    hotelName: '',
    description: '',
    location: '',
    address: '',
    city: '',
    state: '',
    country: '',
    pricePerNight: '',
    numberOfRooms: '',
    availableRooms: '',
    amenities: '',
    rating: '4.5'
  });
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== '' && value !== undefined && value !== null) {
          payload.append(key, value);
        }
      });
      selectedFiles.forEach((file) => payload.append('images', file));

      await api.post('/hotels', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate('/admin/hotels');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add hotel');
    }
  };

  return (
    <div className='container section'>
      <h2>Add Hotel</h2>
      <form className='auth-form' onSubmit={handleSubmit}>
        <input name='hotelName' value={form.hotelName} placeholder='Hotel Name' onChange={handleChange} />
        <textarea name='description' value={form.description} placeholder='Description' onChange={handleChange} />
        <input name='location' value={form.location} placeholder='Location' onChange={handleChange} />
        <input name='address' value={form.address} placeholder='Address' onChange={handleChange} />
        <div className='grid-2'>
          <input name='city' value={form.city} placeholder='City' onChange={handleChange} />
          <input name='state' value={form.state} placeholder='State' onChange={handleChange} />
        </div>
        <div className='grid-2'>
          <input name='country' value={form.country} placeholder='Country' onChange={handleChange} />
          <input name='rating' value={form.rating} placeholder='Rating' onChange={handleChange} />
        </div>
        <div className='grid-2'>
          <input name='pricePerNight' value={form.pricePerNight} type='number' placeholder='Price Per Night' onChange={handleChange} />
          <input name='numberOfRooms' value={form.numberOfRooms} type='number' placeholder='Number of Rooms' onChange={handleChange} />
        </div>
        <div className='grid-2'>
          <input name='availableRooms' value={form.availableRooms} type='number' placeholder='Available Rooms' onChange={handleChange} />
          <input name='amenities' value={form.amenities} placeholder='Amenities (comma separated)' onChange={handleChange} />
        </div>
        <input type='file' multiple onChange={(e) => setSelectedFiles([...e.target.files])} />
        <button type='submit' className='btn btn-primary'>Create Hotel</button>
      </form>
    </div>
  );
};

export default AddHotel;
