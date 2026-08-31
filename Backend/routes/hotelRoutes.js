import express from 'express';
import { getHotels, getHotelById, addHotel, updateHotel, deleteHotel } from '../controllers/hotelController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getHotels);
router.get('/:id', getHotelById);
router.post('/', protect, adminOnly, upload.array('images', 10), addHotel);
router.put('/:id', protect, adminOnly, upload.array('images', 10), updateHotel);
router.delete('/:id', protect, adminOnly, deleteHotel);

export default router;
