import express from "express";
import { login, logout, getProfile } from "../controllers/auth.controller.js";
const router = express.Router();

// POST /api/auth/login
router.post("/login", login);

// POST /api/auth/logout
router.post("/logout", logout);

// GET /api/auth/profile (protected)
router.get("/profile", getProfile);

export default router;
