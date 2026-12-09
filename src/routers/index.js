import express from "express"
import adminRouter from "./admins.js"
import teachersRouter from "./teachers.js"
import catergoryRouter from "./categories.js"
import courseRouter from "./courses.js"
import authRouter from "./auth.js"
import sectionRouter from "./sections.js"
import lessonRouter from "./lessons.js"
import materialRouter from "./materials.js"
import taskRouter from "./tasks.js"
import examRouter from "./exams.js"
import studentRouter from "./students.js"

const router = express.Router()

router.use("/api/v1", adminRouter)
router.use("/api/v1", teachersRouter)
router.use("/api/v1", catergoryRouter)
router.use("/api/v1", courseRouter)
router.use("/api/v1", authRouter)
router.use("/api/v1", sectionRouter)
router.use("/api/v1", lessonRouter)
router.use("/api/v1", materialRouter)
router.use("/api/v1", taskRouter)
router.use("/api/v1", examRouter)
router.use("/api/v1", studentRouter)

export default router 