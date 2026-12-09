import express from "express"
import sectionController from "../controllers/sections.js"
import middleware from "../middleware/validations.js"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"

const router = express.Router()

router
    .post("/sections", authGuard, roleGuard("teacher"), middleware.createSection, sectionController.createSection)
    .get("/sections/:courseId", authGuard,roleGuard("admin", "teacher","student"),sectionController.getAllSections)
    .get("/sections/public/:courseId",sectionController.getSections)
    .put("/sections/:courseId", authGuard, roleGuard("teacher"), middleware.updateSection,sectionController.updateSection)
    .delete("/sections/:courseId",authGuard,roleGuard("teacher"), sectionController.deleteSection)

export default router