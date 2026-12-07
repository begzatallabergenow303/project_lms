import express from "express"
import teacherController from "../controllers/teachers.js"
import middleware from "../middleware/validations.js"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"

const router = express.Router()

router
    .post("/teachers", authGuard,roleGuard("admin"),middleware.createTeacher,teacherController.createTeacher)
    .get("/all/teachers", authGuard,roleGuard("admin"),teacherController.getAllTeachers)
    .get("/teacher/my/courses", authGuard, roleGuard("teacher"),teacherController.getMyCourses)
    .patch("/teachers/:teacherId", middleware.updateTeacher,teacherController.updateTeacher)
    .delete("/teachers/:teacherId", teacherController.deleteTeacher)

export default router