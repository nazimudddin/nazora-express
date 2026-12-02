import { busCollection } from "./bus.model.js";

const createBus = async (data) => {
  const result = await busCollection().insertOne(data);
  return result;
};

export default {
  createBus,
};