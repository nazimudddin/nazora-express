import { tripCollection } from "./trip.model.js";

const createTrip = async (tripData) => {
    const trip = await tripCollection().insertOne(tripData);
    return trip;
}

const getAllTrips = async (operatorId) => {
    const trips = await tripCollection().find({ operatorId }).toArray();
    return trips;
}
export default {
    createTrip,
    getAllTrips
}   