import { Router } from "express";
import { 
  createPatient, 
  getPatients, 
  getPatientById, 
  patchPatient, 
  putPatient, 
  deletePatient 
} from "../controllers/patient.controller.js";

const router = Router();

// CRUD routes for patients
router.post("/", createPatient);
router.get("/", getPatients);
router.get("/:id", getPatientById);
router.patch("/:id", patchPatient);
router.put("/:id", putPatient);
router.delete("/:id", deletePatient);

export default router;
