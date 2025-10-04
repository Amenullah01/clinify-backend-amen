import { Router } from "express";
import { createUser, getUsers, getUserById, patchUser, putUser, deleteUser } from "../controllers/user.controller.js";

const router = Router();

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.patch("/:id", patchUser);
router.put("/:id", putUser);
router.delete("/:id", deleteUser);

export default router;
