import express from "express"
import courseController from "../controllers/courses.js"
import middleware from "../middleware/validations.js"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"
const router = express.Router()
router
    .post("/courses", authGuard, roleGuard("teacher"), middleware.createCourse,courseController.createCourse)
    .get("/all/courses", authGuard, roleGuard("admin"), courseController.getAllCourses)
    .get("/courses", courseController.getCourses)
    .patch("/courses/:courseId", authGuard, roleGuard("admin", "teacher"), middleware.updateCourse, courseController.updateCourse)
    .delete("/courses/:courseId", authGuard,roleGuard("admin"),courseController.deleteCourse)

export default router