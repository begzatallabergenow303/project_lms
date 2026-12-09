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

            if (!bannerType.includes(extname(banner.name))) {
                next(new UnSupportedMediaError(415, "Invalid file type"))
            }

            if (!videoTypoe.includes(extname(intro_video.name))) {
                next(new UnSupportedMediaError(415, "Invalid file type"))
            }

            const existCategory = await pool.query('select * from categories where id=$1', [category_id])

            if (!existCategory.rows.length) {
                return next(new NotFoundError(404, "Category not found!"))
            }

            await pool.query('insert into courses(banner, intro_video, teacher_id, name, description, level, price, category_id) values($1,$2,$3,$4,$5,$6,$7,$8)', [banner_name, intro_name, teacherId, name, description, level, price, category_id])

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

    async getAllCourses() {
        try {
            const courses = await pool.query('select * from courses')

            return {
                status: 200,
                data: courses.rows
            }
        } catch (error) {
            next(new InternalServerError(500, error))
        }
    }

    async getCourses(req,next) {
        const { categoryId } = req.params
        let courses
        if (categoryId) {
            ourses = await pool.query(`select c.name, c.banner, c.description, c.price, json_build_object(
            'photo',t.photo, 
            'fullname', t.fullname
            ) as teacher from courses c inner join teachers t on c.teacher_id=t.id where c.category_id=$1`, [categoryId])

            if(!courses.rows.length){
                return next(new NotFoundError(404, "Not Found!"))
            }
        } else {
            courses = await pool.query(`select c.name, c.banner, c.description, c.price, json_build_object(
            'photo',t.photo, 
            'fullname', t.fullname
            ) as teacher from courses c inner join teachers t on c.teacher_id=t.id`)
        }

        return {
            status: 200,
            data: courses.rows
        }
    }

    async updateCourse(req) {
        const { courseId } = req.params
        const { teacher_id, name, description, price } = req.body

        const existCourse = await pool.query('select * from courses where id=$1', [courseId])

        if (!existCourse.rows.length) {
            return {
                status: 404,
                message: "This course not found!"
            }
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update courses set ${res} where id=$1`, [courseId])

        return {
            status: 200,
            message: "Course successfully updated!"
        }
    }

    async deleteCourse(req) {
        const { courseId } = req.params

        const existCourse = await pool.query('select * from courses where id=$1', [courseId])

        if (!existCourse.rows.length) {
            return {
                status: 404,
                message: "This course not found!"
            }
        }

        await pool.query(`update courses set is_active='false' where id=$1`, [courseId])

        return {
            status: 200,
            message: "Course successfully deleted!"
        }
    }
}

const courseServices = new CourseServices()

export default courseServices