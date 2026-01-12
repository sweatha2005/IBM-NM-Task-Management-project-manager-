import { body } from "express-validator";

export const createTaskValidator = [
  body("title")
    .notEmpty()
    .withMessage("Task title is required"),

  body("priority")
    .isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium or High"),

  body("dueDate")
    .isISO8601()
    .withMessage("Due date must be a valid date")
];
