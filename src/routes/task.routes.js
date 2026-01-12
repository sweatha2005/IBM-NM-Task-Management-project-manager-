import express from "express";
import { createTask } from "../controllers/task.controller.js";
import { createTaskValidator } from "../validators/task.validator.js";

const router = express.Router();

router.post("/create", createTaskValidator, createTask);

export default router;
