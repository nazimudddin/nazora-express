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
        const trips = await tripService.getAllTrips(req.user.id);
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

export default { createTrip, getAllTrips };