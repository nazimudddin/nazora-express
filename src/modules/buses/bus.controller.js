import busService from "./bus.service.js";

const createBus = async (req, res) => {
  try {
    const busData = {
      ...req.body,
      operatorId: req.user.id,
        image: req.file ? req.file.originalname : null,

    };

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
const LoadAllBuses = async (req, res) => {
  try {
    const operatorId = req.user.id;

    const buses = await busService.LoadAllBuses(operatorId);

    res.status(200).send({
      success: true,
      message: "Buses fetched successfully",
      result: buses,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};
const getBusById = async (req, res) => {
  try {
    const bus = await busService.getBusById(req.params.id);

    if (!bus) {
      return res.status(404).send({
        success: false,
        message: "Bus not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Bus fetched successfully",
      result: bus,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

const updateBus = async (req, res) => {
  try {
    const busData = {
      ...req.body,
      operatorId: req.user.id,
    };

    if (req.file) {
      busData.image = req.file.originalname;
    }

    const result = await busService.updateBus(
      req.params.id,
      req.user.id,
      busData
    );

    if (result.matchedCount === 0) {
      return res.status(404).send({
        success: false,
        message: "Bus not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Bus updated successfully",
      result,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};
const deleteBus = async (req, res) => {
  try {
    const result = await busService.deleteBus(req.params.id, req.user.id);

    if (result.deletedCount === 0) {
      return res.status(404).send({
        success: false,
        message: "Bus not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Bus deleted successfully",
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
  LoadAllBuses,
  getBusById,
  createBus,
  updateBus,
  deleteBus,
};