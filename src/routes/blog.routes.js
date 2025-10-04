import { Router } from "express";
import {
  getBlogs,
  getBlogById,
  createBlog,
  putBlog,
  patchBlog,
  deleteBlog
} from "../controllers/blog.controller.js";

const router = Router();

router.get("/", getBlogs);           // GET all
router.get("/:id", getBlogById);     // GET by ID
router.post("/", createBlog);        // CREATE
router.put("/:id", putBlog);         // FULL update
router.patch("/:id", patchBlog);     // PARTIAL update
router.delete("/:id", deleteBlog);   // DELETE

export default router;
