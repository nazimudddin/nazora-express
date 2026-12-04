import express from "express";
import bookingController from "./booking.controller.js";
import verifyAuth from "../../middlewares/auth.middleware.js";

const bookingRouter = express.Router();

bookingRouter.post("/", verifyAuth, bookingController.createBooking);
bookingRouter.get(
  "/trip/:tripId",
  verifyAuth,
  bookingController.getBookedSeats
);

export default bookingRouter;
