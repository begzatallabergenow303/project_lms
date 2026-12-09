import express from "express"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"
import examController from "../controllers/exams.js"

const router = express.Router()
router  
    .post("/exams/:lessonId", authGuard,roleGuard("teacher"), examController.createExam)
    .get("/exams/:lessonId", authGuard,roleGuard("teacher", "admin","student"), examController.getExams)
    .patch("/exams/:lessonId",authGuard, roleGuard("teacher"), examController.updateExam)
    .delete("/exams/:lessonId", authGuard, roleGuard("teacher"), examController.deleteExam)

export default router