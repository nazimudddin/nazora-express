import busService from "./bus.service.js";

const createBus = async (req, res) => {
  try {
    const busData = req.body;

    const result = await busService.createBus(busData);

    res.status(201).send({
      success: true,
      message: "Bus created successfully",
      result,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

export default {
  createBus,
};