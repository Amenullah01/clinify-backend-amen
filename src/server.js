import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import sequelize from "../config/db.js";
import routes from "./routes/index.js"; // centralized routes
import { User, Patient, Doctor, Appointment, HealthRecord } from "./models/index.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser()); // Required for HTTP-only cookies

// CORS setup (important if Next.js is running on a different port)
import cors from "cors";
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000", // your Next.js URL
  credentials: true, // allow sending cookies from frontend
}));

// Mount all routes under /api
app.use("/api", routes);

// Health check route (optional)
app.get("/", (req, res) => {
  res.send("✅ Express server is running and cookies are configured");
});

// Sync database
sequelize.sync({ alter: false, force: false })
  .then(() => console.log("✅ Database synced safely"))
  .catch(err => console.error("❌ Sync error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
