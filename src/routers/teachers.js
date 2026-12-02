import express from "express"
import teacherController from "../controllers/teachers.js"
import middleware from "../middleware/validations.js"

const router = express.Router()

router
    .post("/teachers", middleware.createTeacher,teacherController.createTeacher)
    .get("/all/teachers", teacherController.getAllTeachers)
    .get("/one/teacher/:teacherId", teacherController.getOneTeacher)
    .patch("/teachers/:teacherId", middleware.updateTeacher,teacherController.updateTeacher)
    .delete("/teachers/:teacherId", teacherController.deleteTeacher)

export default router