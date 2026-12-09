import express from "express"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"
import examController from "../controllers/exams.js"
import middleware from "../middleware/validations.js"

const router = express.Router()
router  
    .post("/exams/:lessonId", authGuard,roleGuard("teacher"), middleware.createExam,examController.createExam)
    .get("/exams/:lessonId", authGuard,roleGuard("teacher", "admin","student"), examController.getExams)
    .patch("/exams/:lessonId",authGuard, roleGuard("teacher"), middleware.updateExam,examController.updateExam)
    .delete("/exams/:lessonId", authGuard, roleGuard("teacher"), examController.deleteExam)

export default router