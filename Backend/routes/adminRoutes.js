import express from 'express';
import { getUsers, getDashboardStats, deleteUser } from '../controllers/adminController.js';
import { getAllBookings, updateBookingStatus, deleteBooking } from '../controllers/bookingController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/users', protect, adminOnly, getUsers);
router.delete('/users/:id', protect, adminOnly, deleteUser);
router.get('/bookings', protect, adminOnly, getAllBookings);
router.put('/bookings/:id/status', protect, adminOnly, updateBookingStatus);
router.delete('/bookings/:id', protect, adminOnly, deleteBooking);
router.get('/dashboard', protect, adminOnly, getDashboardStats);

export default router;
