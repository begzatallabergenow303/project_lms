import express from "express"
import categoryController from "../controllers/categories.js"
import middleware from "../middleware/validations.js"
import authGuard from "../middleware/auth.guard.js"
import roleGuard from "../middleware/role.guard.js"

const router = express.Router()
router
    .post("/categories",authGuard, roleGuard("admin"), middleware.createCategory, categoryController.createCategory)
    .get("/categories", authGuard,roleGuard("admin", "teacher"),categoryController.getAllCategory)
    .put("/categories/:categoryId", authGuard,roleGuard("admin"),middleware.updateCategory, categoryController.updateCategory)
    .delete("/categories/:categoryId",authGuard,roleGuard("admin"),categoryController.deleteCategory)

export default router