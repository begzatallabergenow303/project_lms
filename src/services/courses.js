import pool from "../config/db.js";
import { extname, join } from "path"
import { InternalServerError, NotFoundError } from "../utils/errors.js";

class CourseServices {
    async createCourse(req, res, next) {
        try {
            const { name, description, level, price, category_id } = req.body
            const { banner, intro_video } = req.files

            let banner_name = Date.now() + extname(banner.name)
            let intro_name = Date.now() + extname(intro_video.name)

            const existCategory = await pool.query('select * from categories where id=$1', [category_id])

            if (!existCategory.rows.length) {
                return next(new NotFoundError(404, "Category not found!"))
            }

            await pool.query('insert into courses(banner, intro_video, name, description, level, price, category_id) values($1,$2,$3,$4,$5,$6,$7)', [banner_name, intro_name, name, description, level, price, category_id])

            banner.mv(join(proces.cwd(), "src", "uploads", "images", banner_name), (err) => {
                if (err) {
                    console.log(err)
                }
            })

            intro_video.mv(join(process.cwd(), "src", "uploads", "videos", intro_name), (err) => {
                if (err) {
                    console.log(err)
                }
            })

            return {
                status: 201,
                message: "Course created successfully!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }

    // async getAllCategories (){
    //     let categories = await pool.query('select id, name, status from categories')

    //     return{
    //         status: 200,
    //         data: categories.rows
    //     }
    // }

    // async updateCategory(req){
    //     const { categoryId } = req.params
    //     const { name } = req.body 

    //     const existCategory = await pool.query('select * from categories where id=$1', [categoryId])

    //     if(!existCategory.rows.length){
    //         return {
    //             status:404,
    //             message:"This category not found!"
    //         }
    //     }

    //     await pool.query('update categories set name=$1 where id=$2', [name, categoryId])

    //     return {
    //         status: 200,
    //         message: "Category successfully updated!"
    //     }
    // }

    // async deleteCategory(req){
    //     const { categoryId } = req.params

    //     const existCategory = await pool.query('select * from categories where id=$1', [categoryId])

    //     if(!existCategory.rows.length){
    //         return {
    //             status:404,
    //             message:"This category not found!"
    //         }
    //     }

    //     await pool.query(`update categories set status='inactive' where id=$1`, [ categoryId])

    //     return {
    //         status: 200,
    //         message: "Category successfully deleted!"
    //     }
    // }
}

const courseServices = new CourseServices

export default courseServices