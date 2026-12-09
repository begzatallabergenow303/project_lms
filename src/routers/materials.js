import  express from "express"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"
import materailController from "../controllers/materials.js"
import middleware from "../middleware/validations.js"
const router = express.Router()
router
    .post("/materials/:lesson_id", authGuard, roleGuard("teacher"),middleware.createMaterial, materailController.createMaterial)
    .get("/materials/:lesson_id", authGuard,roleGuard("admin", "teacher","student"), materailController.getMaterials)
    .patch("/materials/:lesson_id/:materialId", authGuard,roleGuard("teacher"),middleware.updateMaterial, materailController.updateMaterial)
    .delete("/materials/:lesson_id/:material_id", authGuard, roleGuard("teacher"), materailController.deleteMaterial)

export default router