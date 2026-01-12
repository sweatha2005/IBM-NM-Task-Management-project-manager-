import { validationResult } from "express-validator";
import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  const task = await Task.create(req.body);

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task
  });
};
