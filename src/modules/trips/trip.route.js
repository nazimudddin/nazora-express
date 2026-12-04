import express from "express";
import tripController from "./trip.controller.js";
import verifyAuth, { verifyOperator } from "../../middlewares/auth.middleware.js";

const tripRouter = express.Router();
tripRouter.post("/" ,
    verifyAuth,
    verifyOperator,
     tripController.createTrip); 
tripRouter.get("/", verifyAuth, tripController.getAllTrips);
tripRouter.get("/:id", verifyAuth, tripController.getTripById);
export default tripRouter;