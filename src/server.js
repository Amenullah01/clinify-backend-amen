import express from "express";
import dotenv from "dotenv";
import sequelize from "../config/db.js";
import routes from "./routes/index.js"; // import centralized routes
import { User, Patient, Doctor, Appointment, HealthRecord } from "./models/index.js";

dotenv.config();
const app = express();
app.use(express.json());

// Mount all routes under /api
app.use("/api", routes);

// Sync database
sequelize.sync({ alter: false, force: false })
  .then(() => console.log("✅ Database synced safely"))
  .catch(err => console.error("❌ Sync error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
