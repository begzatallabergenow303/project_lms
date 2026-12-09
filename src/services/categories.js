import pool from "../config/db.js";

class CategoryServices {
    async createCategory(req,res){
        const { name } = req.body

        const existCategory = await pool.query('select * from categories where name=$1', [name])

        if(existCategory.rows.length){
            return {
                status:409,
                message:"This category was created with this name!"
            }
        }

        await pool.query('insert into categories(name) values($1)', [name])

        return {
            status:201, 
            message: "Category created successfully!"
        }
    }

    async getAllCategories (){
        let categories = await pool.query('select id, name, status from categories')

        return{
            status: 200,
            data: categories.rows
        }
    }

    async updateCategory(req){
        const { categoryId } = req.params
        const { name } = req.body 

        const existCategory = await pool.query('select * from categories where id=$1', [categoryId])

        if(!existCategory.rows.length){
            return {
                status:404,
                message:"This category not found!"
            }
        }

        await pool.query('update categories set name=$1 where id=$2', [name, categoryId])

        return {
            status: 200,
            message: "Category successfully updated!"
        }
    }

    async deleteCategory(req){
        const { categoryId } = req.params

        const existCategory = await pool.query('select * from categories where id=$1', [categoryId])

        if(!existCategory.rows.length){
            return {
                status:404,
                message:"This category not found!"
            }
        }

        await pool.query(`update categories set status='inactive' where id=$1`, [ categoryId])

        return {
            status: 200,
            message: "Category successfully deleted!"
        }
    }
}

const categoryService = new CategoryServices()

export default categoryService