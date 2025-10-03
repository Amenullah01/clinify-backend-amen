import { Router } from "express";
import { createPatient, getPatients, getPatientById } from "../controllers/patient.controller.js";

const router = Router();

// Create a patient (linked to User)
router.post("/", createPatient);

// Get all patients
router.get("/", getPatients);

// Get single patient
router.get("/:id", getPatientById);

export default router;
