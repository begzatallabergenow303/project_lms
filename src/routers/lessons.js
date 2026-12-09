import express from "express"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"
import lessonController from "../controllers/lessons.js"
import middleware from "../middleware/validations.js"

const router = express.Router()
router
    .post("/lessons", authGuard,roleGuard("teacher"), middleware.createLesson,lessonController.createLesson)
    .get("/lessons", authGuard, roleGuard("admin", "teacher", "student"),lessonController.getLessons)
    .patch("/lessons/:sectionId/:lesson_id", authGuard,roleGuard("teacher"), middleware.updateLesson,lessonController.updateLesson)
    .delete("/lessons/:sectionId/:lessonId", authGuard, roleGuard("teacher"), lessonController.deleteLesson)
export default router