import Booking from '../models/Booking.js';
import Hotel from '../models/Hotel.js';

const calculateNights = (checkIn, checkOut) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffTime = end - start;
  const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return nights;
};

export const createBooking = async (req, res) => {
  try {
    const { hotelId, checkInDate, checkOutDate, numberOfRooms, numberOfGuests } = req.body;

    if (!hotelId || !checkInDate || !checkOutDate || !numberOfRooms || !numberOfGuests) {
      return res.status(400).json({ success: false, message: 'Please fill in all booking details' });
    }

    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const roomCount = Number(numberOfRooms);
    const guestCount = Number(numberOfGuests);
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (!Number.isFinite(roomCount) || roomCount <= 0) {
      return res.status(400).json({ success: false, message: 'Rooms must be greater than zero' });
    }

    if (!Number.isFinite(guestCount) || guestCount <= 0) {
      return res.status(400).json({ success: false, message: 'Guests must be greater than zero' });
    }

    if (checkIn >= checkOut) {
      return res.status(400).json({ success: false, message: 'Check-out date must be after check-in date' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (checkIn < today) {
      return res.status(400).json({ success: false, message: 'Check-in date cannot be in the past' });
    }

    if (roomCount > hotel.availableRooms) {
      return res.status(400).json({ success: false, message: 'Not enough rooms available for selected dates' });
    }

    if (guestCount > roomCount * 4) {
      return res.status(400).json({ success: false, message: 'Guest count exceeds room capacity' });
    }

    const totalNights = calculateNights(checkInDate, checkOutDate);
    if (totalNights <= 0) {
      return res.status(400).json({ success: false, message: 'Total nights must be greater than zero' });
    }

    const totalPrice = hotel.pricePerNight * roomCount * totalNights;

    const booking = await Booking.create({
      userId: req.user._id,
      hotelId,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      totalNights,
      numberOfRooms: roomCount,
      numberOfGuests: guestCount,
      totalPrice,
      bookingStatus: 'Confirmed'
    });
    
    await Hotel.findByIdAndUpdate(
  hotelId,
  {
    $inc: {
      availableRooms: -roomCount
    }
  },
  { runValidators: false }
);

    const populatedBooking = await Booking.findById(booking._id).populate('hotelId userId');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: populatedBooking
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to create booking' });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate('hotelId').sort({ createdAt: -1 });
    res.status(200).json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch bookings' });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('hotelId userId');
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.status(200).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to fetch booking' });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    if (booking.bookingStatus === 'Cancelled' || booking.bookingStatus === 'Completed') {
      return res.status(400).json({ success: false, message: 'This booking cannot be cancelled' });
    }

    const today = new Date();
    if (new Date(booking.checkInDate) <= today) {
      return res.status(400).json({ success: false, message: 'Bookings can only be cancelled before check-in' });
    }

    booking.bookingStatus = 'Cancelled';
    await booking.save();

  const hotel = await Hotel.findById(booking.hotelId);

if (hotel) {
  await Hotel.findByIdAndUpdate(
    booking.hotelId,
    {
      $inc: {
        availableRooms: booking.numberOfRooms
      }
    },
    { runValidators: false }
  );
}

    res.status(200).json({ success: true, message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to cancel booking' });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('userId hotelId').sort({ createdAt: -1 });
    res.status(200).json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch all bookings' });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    booking.bookingStatus = status;
    await booking.save();

    res.status(200).json({ success: true, message: 'Booking status updated successfully', booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to update booking status' });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    await booking.deleteOne();
    res.status(200).json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to delete booking' });
  }
};
