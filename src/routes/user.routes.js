import { Router } from "express";
import { createUser, getUsers, getUserById } from "../controllers/user.controller.js";

const router = Router();

// Create a new user
router.post("/", createUser);

// Get all users
router.get("/", getUsers);

// Get a single user by ID
router.get("/:id", getUserById);

export default router;
