import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema({
  hotelName: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  pricePerNight: { type: Number, required: true, min: 0 },
  numberOfRooms: { type: Number, required: true, min: 1 },
  availableRooms: { type: Number, required: true, min: 0 },
  amenities: [{ type: String }],
  images: [{ type: String }],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  createdAt: { type: Date, default: Date.now }
});

const Hotel = mongoose.model('Hotel', hotelSchema);
export default Hotel;
