import { Router } from "express";
import {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  putTestimonial,
  patchTestimonial,
  deleteTestimonial
} from "../controllers/testimonial.controller.js";

const router = Router();

router.get("/", getTestimonials);            // GET all
router.get("/:id", getTestimonialById);     // GET by ID
router.post("/", createTestimonial);        // CREATE
router.put("/:id", putTestimonial);         // FULL update
router.patch("/:id", patchTestimonial);     // PARTIAL update
router.delete("/:id", deleteTestimonial);   // DELETE

export default router;
