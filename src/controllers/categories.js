import categoryService from "../services/categories.js";

class CategoryControllers{
    async createCategory(req,res){
        let resData = await categoryService.createCategory(req)
        return res.status(resData.status).json(resData)
    }

    async getAllCategory(req,res){
        let resData = await categoryService.getAllCategories()
        return res.status(resData.status).json(resData)
    }

    async updateCategory(req,res){
        let resData = await categoryService.updateCategory(req)
        return res.status(resData.status).json(resData)
    }

    async deleteCategory(req,res){
        let resData = await categoryService.deleteCategory(req)
        return res.status(resData.status).json(resData)
    }
}

const categoryController = new CategoryControllers()

export default categoryController