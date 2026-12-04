import { ObjectId } from "mongodb";
import { busCollection } from "./bus.model.js";

const createBus = async (data) => {
  const result = await busCollection().insertOne(data);
  return result;
};



const LoadAllBuses = async (operatorId) => {
  const buses = await busCollection()
    .find({ operatorId })
    .toArray();

  return buses;
};

const getBusById = async (id) => {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  return busCollection().findOne({ _id: new ObjectId(id) });
};

const updateBus = async (id, operatorId, data) => {
  const result = await busCollection().updateOne(
    { _id: new ObjectId(id), operatorId },
    { $set: data }
  );

  return result;
};

const deleteBus = async (id, operatorId) => {
  const result = await busCollection().deleteOne({
    _id: new ObjectId(id),
    operatorId,
  });

  return result;
};
export default {
  createBus,
  LoadAllBuses,
  getBusById,
  updateBus,
  deleteBus
};