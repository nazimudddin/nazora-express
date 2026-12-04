import express from "express";
import busController from "./bus.controller.js";
 import multer from "multer";
import verifyAuth, { verifyOperator } from "../../middlewares/auth.middleware.js";

const busRouter = express.Router();
 const upload = multer({ storage: multer.memoryStorage() });
busRouter.post("/",
    verifyAuth,
    verifyOperator,
    upload.single("image"), busController.createBus);
busRouter.get(
  "/",
  verifyAuth,
  verifyOperator,
  busController.LoadAllBuses
);
busRouter.get("/:id", verifyAuth, busController.getBusById);
busRouter.put(
  "/:id",
  verifyAuth,
  verifyOperator,
  upload.single("image"),
  busController.updateBus
);
busRouter.delete(
  "/:id",
  verifyAuth,
  verifyOperator,
  busController.deleteBus
);

export default busRouter;
