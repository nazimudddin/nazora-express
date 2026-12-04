import tripService from "./trip.service.js";

const createTrip = async (req, res) => {
    try {
        const tripData = {
            ...req.body,
            operatorId: req.user.id,
        }
        const trip = await tripService.createTrip(tripData);
        res.status(201).json({
            success: true,
            data: trip
        });
    }
   catch (error) {
    res.status(500).json({
        success: false,
        message: "Error creating trip",
        error: error.message
    });
}
};

const getAllTrips = async(req,res)=>{
    try{
        const operatorId = req.user.role === "operator" ? req.user.id : undefined;
        const trips = await tripService.getAllTrips(operatorId);
        res.status(200).json({
            success: true,
            data: trips
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching trips",
            error: error.message
        });
    }
}

const getTripById = async (req, res) => {
    try {
        const trip = await tripService.getTripById(req.params.id);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found"
            });
        }

        res.status(200).json({
            success: true,
            data: trip
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching trip",
            error: error.message
        });
    }
}

export default { createTrip, getAllTrips, getTripById };