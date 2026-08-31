import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { getImageUrl } from '../utils/imageUrl';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [sort, setSort] = useState('');

  const fetchHotels = async () => {
    try {
      const response = await api.get('/hotels');
      let items = response.data.hotels;
      if (search) {
        items = items.filter((hotel) => hotel.hotelName.toLowerCase().includes(search.toLowerCase()) || hotel.location.toLowerCase().includes(search.toLowerCase()));
      }
      if (city) {
        items = items.filter((hotel) => hotel.city.toLowerCase() === city.toLowerCase());
      }
      if (sort === 'price-low') items = [...items].sort((a, b) => a.pricePerNight - b.pricePerNight);
      if (sort === 'price-high') items = [...items].sort((a, b) => b.pricePerNight - a.pricePerNight);
      if (sort === 'rating') items = [...items].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      setHotels(items);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, [search, city, sort]);

  return (
    <div className='container section'>
      <div className='filters'>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search hotel or location' />
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder='City' />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value=''>Sort by</option>
          <option value='price-low'>Price: Low to High</option>
          <option value='price-high'>Price: High to Low</option>
          <option value='rating'>Rating</option>
        </select>
      </div>

      <div className='card-grid'>
        {hotels.map((hotel) => (
          <div className='hotel-card' key={hotel._id}>
            <img src={getImageUrl(hotel.images?.[0]) || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'} alt={hotel.hotelName} />
            <div className='hotel-card-body'>
              <div className='hotel-meta'>
                <span>{hotel.city}</span>
                <span>⭐ {hotel.rating || 4.8}</span>
              </div>
              <h3>{hotel.hotelName}</h3>
              <p>{hotel.location}</p>
              <div className='amenities'>{hotel.amenities?.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
              <div className='hotel-footer'>
                <strong>${hotel.pricePerNight}/night</strong>
                <div className='actions-inline'>
                  <Link to={`/hotel/${hotel._id}`} className='btn btn-secondary small'>View Details</Link>
                  <Link to={`/login`} className='btn btn-primary small'>Book Now</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;
