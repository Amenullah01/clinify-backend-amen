import { Router } from "express";
import { createDoctor, getDoctors, getDoctorById, patchDoctor, putDoctor, deleteDoctor } from "../controllers/doctor.controller.js";

const router = Router();

router.post("/", createDoctor);
router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.patch("/:id", patchDoctor);
router.put("/:id", putDoctor);
router.delete("/:id", deleteDoctor);

export default router;
