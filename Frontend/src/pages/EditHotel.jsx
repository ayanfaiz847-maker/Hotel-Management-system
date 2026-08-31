import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { getImageUrl } from '../utils/imageUrl';

const EditHotel = () => {
  const { id } = useParams();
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
    rating: ''
  });
  const [currentImages, setCurrentImages] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);

  useEffect(() => {
    const fetchHotel = async () => {
      const response = await api.get(`/hotels/${id}`);
      const hotel = response.data.hotel;
      setForm({
        hotelName: hotel.hotelName,
        description: hotel.description,
        location: hotel.location,
        address: hotel.address,
        city: hotel.city,
        state: hotel.state,
        country: hotel.country,
        pricePerNight: hotel.pricePerNight,
        numberOfRooms: hotel.numberOfRooms,
        availableRooms: hotel.availableRooms,
        amenities: hotel.amenities?.join(', '),
        rating: hotel.rating
      });
      setCurrentImages(hotel.images || []);
    };
    fetchHotel();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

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

      await api.put(`/hotels/${id}`, payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate('/admin/hotels');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update hotel');
    }
  };

  return (
    <div className='container section'>
      <h2>Edit Hotel</h2>
      <form className='auth-form' onSubmit={handleSubmit}>
        <input name='hotelName' value={form.hotelName} onChange={handleChange} />
        <textarea name='description' value={form.description} onChange={handleChange} />
        <input name='location' value={form.location} onChange={handleChange} />
        <input name='address' value={form.address} onChange={handleChange} />
        <div className='grid-2'>
          <input name='city' value={form.city} onChange={handleChange} />
          <input name='state' value={form.state} onChange={handleChange} />
        </div>
        <div className='grid-2'>
          <input name='country' value={form.country} onChange={handleChange} />
          <input name='rating' value={form.rating} onChange={handleChange} />
        </div>
        <div className='grid-2'>
          <input name='pricePerNight' type='number' value={form.pricePerNight} onChange={handleChange} />
          <input name='numberOfRooms' type='number' value={form.numberOfRooms} onChange={handleChange} />
        </div>
        <div className='grid-2'>
          <input name='availableRooms' type='number' value={form.availableRooms} onChange={handleChange} />
          <input name='amenities' value={form.amenities} onChange={handleChange} />
        </div>

        <div>
          <h3>Current Images</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '20px' }}>
            {currentImages.map((img, idx) => (
              <img key={idx} src={getImageUrl(img)} alt={`Hotel ${idx + 1}`} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px' }} />
            ))}
          </div>
        </div>

        <div>
          <label>Upload New Images</label>
          <input type='file' multiple onChange={(e) => setSelectedFiles([...e.target.files])} />
          {selectedFiles.length > 0 && <p style={{ color: 'green', marginTop: '10px' }}>{selectedFiles.length} new images selected</p>}
        </div>

        <button type='submit' className='btn btn-primary'>Update Hotel</button>
      </form>
    </div>
  );
};

export default EditHotel;
