import express from "express"
import courseController from "../controllers/courses.js"
const router = express.Router()
router
    .post("/courses", courseController.createCourse)
    .get("/all/courses", courseController.getAllCourses)
    .put("/courses/:courseId", courseController.updateCourse)
    .delete("/courses/:courseId", courseController.deleteCourse)

export default router