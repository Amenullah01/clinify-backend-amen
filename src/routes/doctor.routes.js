import { Router } from "express";
import { createDoctor, getDoctors, getDoctorById } from "../controllers/doctor.controller.js";

const router = Router();

router.post("/", createDoctor);
router.get("/", getDoctors);
router.get("/:id", getDoctorById);

export default router;
