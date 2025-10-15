import { Router } from "express";
import {
  createUser,
  getUsers,
  getUserById,
  patchUser,
  putUser,
  deleteUser,
} from "../controllers/user.controller.js";

import { verifyToken, checkRole } from "../middlewares/auth.middleware.js";
import { checkUserOwnership } from "../middlewares/ownership.middleware.js";

const router = Router();

// Admin-only routes
router.get("/", verifyToken, checkRole(["ADMIN"]), getUsers);
router.post("/", verifyToken, checkRole(["ADMIN"]), createUser);
router.delete("/:id", verifyToken, checkRole(["ADMIN"]), deleteUser);

// Routes accessible by user himself or admin
router.get("/:id", verifyToken, checkUserOwnership, getUserById);
router.patch("/:id", verifyToken, checkUserOwnership, patchUser);
router.put("/:id", verifyToken, checkUserOwnership, putUser);

export default router;
