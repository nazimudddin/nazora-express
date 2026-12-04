import { ObjectId } from "mongodb";
import { tripCollection } from "./trip.model.js";

const createTrip = async (tripData) => {
    const trip = await tripCollection().insertOne(tripData);
    return trip;
}

const getAllTrips = async (operatorId) => {
    const filter = operatorId
        ? { operatorId }
        : { status: { $nin: ["cancelled", "completed"] } };

    const trips = await tripCollection()
        .find(filter)
        .sort({ departureDate: 1, departureTime: 1 })
        .toArray();

    return trips;
}
const getTripById = async (id) => {
    if (!ObjectId.isValid(id)) {
        return null;
    }

    return tripCollection().findOne({ _id: new ObjectId(id) });
}

export default {
    createTrip,
    getAllTrips,
    getTripById
}   