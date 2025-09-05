import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";

// 📌 Routes
import authRoutes from "./routes/authRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
import callRoutes from "./routes/callRoutes.js";

// 📌 Config
dotenv.config();
connectDB();

const app = express();

// 📌 Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// 📌 API Routes
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/calls", callRoutes);

// 📌 Error handler
app.use((req, res) => {
  res.status(404).json({ message: "API topilmadi" });
});

export default app;
