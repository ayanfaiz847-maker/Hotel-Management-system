import User from '../models/User.js';
import Hotel from '../models/Hotel.js';
import Booking from '../models/Booking.js';

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: 'admin' } }).select('-password').sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(403).json({ success: false, message: 'Admin accounts cannot be removed' });
    }

    await user.deleteOne();
    res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to delete user' });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const [totalHotels, totalUsers, totalBookings, activeBookings, cancelledBookings, revenue] = await Promise.all([
      Hotel.countDocuments(),
      User.countDocuments({ role: { $ne: 'admin' } }),
      Booking.countDocuments(),
      Booking.countDocuments({ bookingStatus: 'Confirmed' }),
      Booking.countDocuments({ bookingStatus: 'Cancelled' }),
      Booking.aggregate([{ $group: { _id: null, total: { $sum: '$totalPrice' } } }])
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalHotels,
        totalUsers,
        totalBookings,
        activeBookings,
        cancelledBookings,
        totalRevenue: revenue[0]?.total || 0
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get dashboard stats' });
  }
};
