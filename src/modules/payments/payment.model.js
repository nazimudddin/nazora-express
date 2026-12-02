import { getDB } from "../../config/db.js";

/**
 * Returns the payments collection.
 * Resolved lazily so importing the app does not require an active DB connection.
 */
export const getPaymentsCollection = () => getDB().collection("payments");
