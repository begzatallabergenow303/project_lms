import express from "express"
import categoryController from "../controllers/categories.js"

const router = express.Router()
router
    .post("/categories", categoryController.createCategory)
    .get("/categories", categoryController.getAllCategory)
    .put("/categories/:categoryId", categoryController.updateCategory)
    .delete("/categories/:categoryId", categoryController.deleteCategory)

export default router