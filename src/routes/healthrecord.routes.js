import { Router } from "express";
import { createHealthRecord, getHealthRecords, getHealthRecordById } from "../controllers/healthrecord.controller.js";

const router = Router();

router.post("/", createHealthRecord);
router.get("/", getHealthRecords);
router.get("/:id", getHealthRecordById);

export default router;
