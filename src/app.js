import express from "express";
import cors from "cors";
import paymentsRouter from "./modules/payments/payments.routes.js";
import busRouter from "./modules/buses/bus.routes.js";

const app = express();

// Global middleware
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/payments", paymentsRouter);
app.use("/api/buses", busRouter);


// Health-check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Bus Express API is running",
  });
});

export default app;
