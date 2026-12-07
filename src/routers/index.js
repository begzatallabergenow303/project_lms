import express from "express"
import adminRouter from "./admins.js"
import teachersRouter from "./teachers.js"
import catergoryRouter from "./categories.js"
import courseRouter from "./courses.js"
import authRouter from "./auth.js"
import sectionRouter from "./sections.js"

const router = express.Router()

router.use("/api/v1", adminRouter)
router.use("/api/v1", teachersRouter)
router.use("/api/v1", catergoryRouter)
router.use("/api/v1", courseRouter)
router.use("/api/v1", authRouter)
router.use("/api/v1", sectionRouter)

export default router 