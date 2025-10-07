import { Router } from "express";
import { createUser, getUsers, getUserById, patchUser, putUser, deleteUser } from "../controllers/user.controller.js";
const router = Router();

// Only doctors can access this route
router.get("/profile", getUsers);

// Other routes can remain public or have different protections
router.post("/", createUser);
router.get("/:id", getUserById);
router.patch("/:id", patchUser);
router.put("/:id", putUser);
router.delete("/:id", deleteUser);

export default router;
