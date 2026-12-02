import express from "express";
import paymentController from "./payment.controller.js";

const paymentRouter = express.Router();

paymentRouter.get("/", paymentController.getAllPayments);

export default paymentRouter;
