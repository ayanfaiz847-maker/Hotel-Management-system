import Hotel from '../models/Hotel.js';

export const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, hotels });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch hotels' });
  }
};

export const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    res.status(200).json({ success: true, hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to fetch hotel' });
  }
};

export const addHotel = async (req, res) => {
  try {
    const { hotelName, description, location, address, city, state, country, pricePerNight, numberOfRooms, availableRooms, amenities, rating } = req.body;

    if (!hotelName || !description || !location || !address || !city || !state || !country || !pricePerNight || !numberOfRooms) {
      return res.status(400).json({ success: false, message: 'Please provide all required hotel fields' });
    }

    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];
    const parsedAmenities = Array.isArray(amenities)
      ? amenities
      : (amenities ? amenities.split(',').map(item => item.trim()).filter(Boolean) : []);

    const hotel = await Hotel.create({
      hotelName,
      description,
      location,
      address,
      city,
      state,
      country,
      pricePerNight: Number(pricePerNight),
      numberOfRooms: Number(numberOfRooms),
      availableRooms: Number(availableRooms ?? numberOfRooms),
      amenities: parsedAmenities,
      images,
      rating: Number(rating || 0)
    });

    res.status(201).json({ success: true, message: 'Hotel added successfully', hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to add hotel' });
  }
};

export const updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const updatedData = { ...req.body };
    if (req.files && req.files.length > 0) {
      updatedData.images = req.files.map(file => `/uploads/${file.filename}`);
    }
    if (updatedData.amenities && typeof updatedData.amenities === 'string') {
      updatedData.amenities = updatedData.amenities.split(',').map(item => item.trim());
    }

    Object.assign(hotel, updatedData);
    await hotel.save();

    res.status(200).json({ success: true, message: 'Hotel updated successfully', hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to update hotel' });
  }
};

export const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    await hotel.deleteOne();
    res.status(200).json({ success: true, message: 'Hotel deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to delete hotel' });
  }
};
