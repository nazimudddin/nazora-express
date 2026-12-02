import express from "express";
import busController from "./bus.controller.js";
 import multer from "multer";

const busRouter = express.Router();
 const upload = multer({ storage: multer.memoryStorage() });
busRouter.post("/", upload.single("image"), busController.createBus);
export default busRouter;
