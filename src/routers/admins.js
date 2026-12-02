import express from "express"
import adminController from "../controllers/admins.js"
import middleware from "../middleware/validations.js"
const router = express.Router()

router
    .post("/admins", middleware.createAdmin, adminController.createAdmin)
    .get("/admins", adminController.getAllAdmins)
    .get("/one/admin/:adminId", adminController.getOneAdmin)
    .patch("/admins/:adminId",middleware.updateAdmin,adminController.updateAdmin)
    .delete("/admins/:adminId", adminController.deleteAdmin)

export default router