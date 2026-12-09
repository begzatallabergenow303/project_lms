import { extname, join } from "path"
import pool from "../config/db.js"
import { ForbiddenError, NotFoundError,UnSupportedMediaError } from "../utils/errors.js"
class LessonService {
    async createLesson(req, next) {
        const { section_id, name, description } = req.body
        const { file } = req.files
        let teacherId = req.user.id

        let existSection = await pool.query('select * from sections where id=$1', [section_id])

        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from sections s inner join courses c on s.course_id=c.id where s.id=$1', [section_id])

        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        const filename = Date.now() + extname(file.name)
        let videoTypoe = [".avi", ".mov", ".mp4"]
        if (!videoTypoe.includes(extname(file.name))) {
            next(new UnSupportedMediaError(415, "Invalid file type"))
        }

        await pool.query('insert into lessons(section_id, name, description, file) values ($1,$2,$3,$4)', [section_id, name, description, filename])

        file.mv(join(process.cwd(), "src", "uploads", "videos", filename), err => {
            if (err) {
                console.log(err)
            }
        })

        return {
            status: 201,
            message: "Lesson created succesfully!"
        }
    }

    async getLessons(req) {
        const { section_id } = req.body
        let userId = req.user.id

        let existSection = await pool.query('select * from sections where id=$1', [section_id])

        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from sections s inner join courses c on s.course_id=c.id inner join payments p on c.id=p.course_id where s.id=$1', [section_id])
        if (userId !== permission.rows[0].teacher_id && userId !== permission.rows[0].student_id) {
            return next(new ForbiddenError(403, "Forbidden"))
        }


        let lessons = await pool.query('select * from lessons')

        return {
            status: 200,
            data: lessons.rows
        }
    }

    async updateLesson(req, next) {
        const { sectionId, lesson_id } = req.params
        const { section_name, name, description } = req.body
        let teacherId = req.user.id

        const existSection = await pool.query('select * from sections where id=$1', [sectionId])
        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from sections s inner join courses c on s.course_id=c.id where s.id=$1', [sectionId])

        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let str = ""
        for (let key in req.body) {
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length - 1, 1)
        let res = s.join("")

        await pool.query(`update lessons set ${res} where id=$1 and section_id=$2`, [lesson_id, sectionId])

        return {
            status: 200,
            message: "Lesson successfully updated!"
        }

    }

    async deleteLesson(req, next) {
        const { sectionId, lessonId } = req.params
        let teacherId = req.user.id

        const existSection = await pool.query('select * from sections where id=$1', [sectionId])
        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from sections s inner join courses c on s.course_id=c.id where s.id=$1', [sectionId])

        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        await pool.query('delete from lessons where id=$1 and section_id=$2', [lessonId, sectionId])

        return {
            status: 200,
            message: "Lesson deleted!"
        }
    }
}

const lessonService = new LessonService()
export default lessonService