import { getDB } from "../../config/db.js";

/**
 * Returns the bookings collection.
 * Resolved lazily so importing the app does not require an active DB connection.
 */
export const bookingCollection = () => getDB().collection("bookings");
