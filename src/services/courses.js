import pool from "../config/db.js";
import { extname, join } from "path"
import { InternalServerError, NotFoundError, UnSupportedMediaError } from "../utils/errors.js";

class CourseServices {
    async createCourse(req, res, next) {
        try {
            const { name, description, level, price, category_id } = req.body
            const { banner, intro_video } = req.files
            let teacherId = req.user.id

            let banner_name = Date.now() + extname(banner.name)
            let intro_name = Date.now() + extname(intro_video.name)
            let bannerType = [".jpeg", ".jpg", ".png", ".svg"]
            let videoTypoe = [".avi", ".mov", ".mp4"]

            if(!bannerType.includes(extname(banner.name))){
                next(new UnSupportedMediaError(415, "Invalid file type"))
            }

            if(!videoTypoe.includes(extname(intro_video.name))){
                next(new UnSupportedMediaError(415, "Invalid file type"))
            }

            const existCategory = await pool.query('select * from categories where id=$1', [category_id])

            if (!existCategory.rows.length) {
                return next(new NotFoundError(404, "Category not found!"))
            }

            await pool.query('insert into courses(banner, intro_video, teacher_id, name, description, level, price, category_id) values($1,$2,$3,$4,$5,$6,$7,$8)', [banner_name, intro_name, teacherId,name, description, level, price, category_id])

            banner.mv(join(process.cwd(), "src", "uploads", "images", banner_name), (err) => {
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
            throw error
        }
    }

    async getAllCourses (){
        try {
            const courses = await pool.query('select * from courses')

            return {
                status : 200,
                data: courses.rows
            }
        } catch (error) {
            next(new InternalServerError(500, error))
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

const courseServices = new CourseServices

export default courseServices