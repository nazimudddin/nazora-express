import bookingService from "./booking.service.js";

const createBooking = async (req, res) => {
  try {
    const booking = await bookingService.createBooking({
      tripId: req.body.tripId,
      passengerId: req.user.id,
      seats: req.body.seats,
    });

    res.status(201).json({
      success: true,
      message: "Booking confirmed",
      data: booking,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to create booking",
    });
  }
};

const getBookedSeats = async (req, res) => {
  try {
    const seats = await bookingService.getBookedSeats(
      req.params.tripId,
      req.user.id
    );

    res.status(200).json({
      success: true,
      data: seats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch booked seats",
    });
  }
};

export default {
  createBooking,
  getBookedSeats,
};
