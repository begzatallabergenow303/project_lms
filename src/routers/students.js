import express from "express"
import studentController from "../controllers/students.js"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"

const router = express.Router()
router
    .get("/students/my/courses", authGuard,roleGuard("student"),studentController.getMyCourses)

export default router