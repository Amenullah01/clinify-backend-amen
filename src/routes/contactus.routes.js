import { Router } from "express";
import {
  getMessages,
  getMessageById,
  createMessage,
  putMessage,
  patchMessage,
  deleteMessage
} from "../controllers/contactus.controller.js";

const router = Router();

router.get("/", getMessages);            // GET all
router.get("/:id", getMessageById);     // GET by ID
router.post("/", createMessage);        // CREATE
router.put("/:id", putMessage);         // FULL update
router.patch("/:id", patchMessage);     // PARTIAL update
router.delete("/:id", deleteMessage);   // DELETE

export default router;
