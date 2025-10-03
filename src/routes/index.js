import express from "express";
import userRoutes from "./user.routes.js";
import patientRoutes from "./patient.routes.js";
import doctorRoutes from "./doctor.routes.js";
import appointmentRoutes from "./appointment.routes.js";
import healthRecordRoutes from "./healthrecord.routes.js";

const router = express.Router();

// Mount all routes
router.use("/users", userRoutes);
router.use("/patients", patientRoutes);
router.use("/doctors", doctorRoutes);
router.use("/appointments", appointmentRoutes);
router.use("/healthrecords", healthRecordRoutes);

export default router;
