import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { getImageUrl } from '../utils/imageUrl';

const Home = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await api.get('/hotels');
        setHotels(response.data.hotels.slice(0, 3));
      } catch (error) {
        console.error(error);
      }
    };

    fetchHotels();
  }, []);

  return (
    <div>
      <section className='hero'>
        <div className='container hero-grid'>
          <div>
            <p className='eyebrow'>Plan your next stay</p>
            <h1>Find your perfect hotel getaway</h1>
            <p>Book premium stays, explore dreamy locations, and manage all your reservations in one place.</p>
            <div className='hero-actions'>
              <Link to='/hotels' className='btn btn-primary'>Explore Hotels</Link>
              <Link to='/login' className='btn btn-secondary'>Login</Link>
            </div>
          </div>
          <div className='hero-card'>
            <div className='mini-stat'>
              <strong>1200+</strong>
              <span>Happy Guests</span>
            </div>
            <div className='mini-stat'>
              <strong>250+</strong>
              <span>Properties</span>
            </div>
            <div className='mini-stat'>
              <strong>4.8/5</strong>
              <span>Guest Rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className='section container'>
        <div className='section-heading'>
          <h2>Featured stays</h2>
          <Link to='/hotels' className='link'>View all</Link>
        </div>
        <div className='card-grid'>
          {hotels.map((hotel) => (
            <div key={hotel._id} className='hotel-card'>
              <img src={getImageUrl(hotel.images?.[0]) || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80'} alt={hotel.hotelName} />
              <div className='hotel-card-body'>
                <div className='hotel-meta'>
                  <span>{hotel.city}</span>
                  <span>⭐ {hotel.rating || 4.5}</span>
                </div>
                <h3>{hotel.hotelName}</h3>
                <p>{hotel.location}</p>
                <div className='hotel-footer'>
                  <strong>${hotel.pricePerNight}</strong>
                  <Link to={`/hotel/${hotel._id}`} className='btn btn-primary small'>View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
