import  express from "express"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"
import taskController from "../controllers/tasks.js"
import middleware from "../middleware/validations.js"
const router = express.Router()
router 
    .post("/tasks/:lesson_id", authGuard,roleGuard("teacher"),middleware.createTask, taskController.createTask)
    .get("/tasks/:lesson_id", authGuard,roleGuard("teacher", "admin", "student"), taskController.getTasks)
    .patch("/tasks/:lesson_id/:task_id", authGuard, roleGuard("teacher"),middleware.updateTask, taskController.updateTask)
    .delete("/tasks/:lesson_id/:task_id", authGuard, roleGuard("teacher"), taskController.deleteTask)

export default router