import tripService from "../trips/trip.service.js";
import busService from "../buses/bus.service.js";
import { bookingCollection } from "./booking.model.js";

let bookingIndexPromise;

const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const ensureBookingIndex = () => {
  if (!bookingIndexPromise) {
    bookingIndexPromise = bookingCollection()
      .createIndex({ tripId: 1, seats: 1 }, { unique: true })
      .catch((error) => {
        bookingIndexPromise = undefined;
        throw error;
      });
  }

  return bookingIndexPromise;
};

const parseSeatLayout = (seatLayout) => {
  const segments = String(seatLayout || "2+2")
    .split("+")
    .map((segment) => Number(segment))
    .filter((segment) => Number.isInteger(segment) && segment > 0);

  return segments.length > 0 ? segments : [2, 2];
};

const generateSeats = (totalSeats, seatLayout) => {
  const seatCount = Number(totalSeats);

  if (!Number.isInteger(seatCount) || seatCount <= 0) {
    return [];
  }

  const segments = parseSeatLayout(seatLayout);
  const seats = [];
  let row = 1;
  let seatsPlaced = 0;

  while (seatsPlaced < seatCount) {
    let seatIndexInRow = 0;

    for (const segment of segments) {
      for (let index = 0; index < segment; index += 1) {
        if (seatsPlaced >= seatCount) {
          break;
        }

        seats.push(
          `${row}${String.fromCharCode(65 + seatIndexInRow)}`
        );
        seatIndexInRow += 1;
        seatsPlaced += 1;
      }
    }

    row += 1;
  }

  return seats;
};

const groupBookedSeats = (bookings, passengerId) => {
  const mySeatSet = new Set();
  const bookedSeatSet = new Set();

  for (const booking of bookings) {
    const seats = Array.isArray(booking.seats) ? booking.seats : [];
    const isMyBooking =
      String(booking.passengerId) === String(passengerId);

    for (const seat of seats) {
      bookedSeatSet.add(seat);

      if (isMyBooking) {
        mySeatSet.add(seat);
      }
    }
  }

  const sortSeats = (seats) =>
    seats.sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true })
    );

  return {
    mySeats: sortSeats([...mySeatSet]),
    otherBookedSeats: sortSeats(
      [...bookedSeatSet].filter((seat) => !mySeatSet.has(seat))
    ),
  };
};

const getBookedSeats = async (tripId, passengerId) => {
  const bookings = await bookingCollection()
    .find(
      { tripId, bookingStatus: { $ne: "cancelled" } },
      { projection: { seats: 1, passengerId: 1 } }
    )
    .toArray();

  return groupBookedSeats(bookings, passengerId);
};

const createBooking = async ({ tripId, passengerId, seats }) => {
  if (!tripId) {
    throw createHttpError(400, "Trip id is required");
  }

  if (!Array.isArray(seats) || seats.length === 0) {
    throw createHttpError(400, "Select at least one seat");
  }

  const requestedSeats = [
    ...new Set(
      seats
        .map((seat) => String(seat).trim().toUpperCase())
        .filter(Boolean)
    ),
  ];

  const trip = await tripService.getTripById(tripId);

  if (!trip) {
    throw createHttpError(404, "Trip not found");
  }

  if (["cancelled", "completed"].includes(trip.status)) {
    throw createHttpError(400, "This trip is not available for booking");
  }

  const bus = await busService.getBusById(String(trip.busId));

  if (!bus) {
    throw createHttpError(404, "Bus information not found");
  }

  const validSeats = generateSeats(bus.totalSeats, bus.seatLayout);
  const invalidSeats = requestedSeats.filter(
    (seat) => !validSeats.includes(seat)
  );

  if (invalidSeats.length > 0) {
    throw createHttpError(
      400,
      `Invalid seat selection: ${invalidSeats.join(", ")}`
    );
  }

  const existingBooking = await bookingCollection().findOne({
    tripId,
    bookingStatus: { $ne: "cancelled" },
    seats: { $in: requestedSeats },
  });

  if (existingBooking) {
    throw createHttpError(409, "Some selected seats are already booked");
  }

  const ticketPrice = Number(trip.ticketPrice) || 0;
  const now = new Date();

  const booking = {
    tripId,
    busId: String(trip.busId),
    operatorId: trip.operatorId ?? null,
    passengerId,
    seats: requestedSeats,
    passengerCount: requestedSeats.length,
    ticketPrice,
    totalPrice: ticketPrice * requestedSeats.length,
    bookingStatus: "confirmed",
    paymentStatus: "unpaid",
    createdAt: now,
    updatedAt: now,
  };

  await ensureBookingIndex();

  try {
    const result = await bookingCollection().insertOne(booking);

    return {
      ...booking,
      _id: result.insertedId,
    };
  } catch (error) {
    if (error?.code === 11000) {
      throw createHttpError(
        409,
        "Some selected seats are already booked"
      );
    }

    throw error;
  }
};

export default {
  createBooking,
  getBookedSeats,
  groupBookedSeats,
  generateSeats,
};
