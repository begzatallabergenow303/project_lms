import pool from "../config/db.js"
import { extname, join } from "path"
import { ConflictError, ForbiddenError, NotFoundError, UnSupportedMediaError } from "../utils/errors.js"
class TaskService {
    async createTask(req, next) {
        const { lesson_id } = req.params
        const { description } = req.body
        const file = req.files?.file
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lesson_id])
        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let existTask = await pool.query('select * from tasks where lesson_id=$1', [lesson_id])
        if (existTask.rows.length) {
            return next(new ConflictError(409, "Task already given!"))
        }

        const filename = file ? Date.now() + extname(file.name) : null
        let fileType = [".avi", ".mov", ".mp4", ".jpeg", ".jpg", ".png", ".svg"]
        if (!fileType.includes(extname(file.name))) {
            next(new UnSupportedMediaError(415, "Invalid file type"))
        }

        await pool.query('insert into tasks(lesson_id,description,file) values($1,$2,$3)', [lesson_id, description, filename])

        if (file) {
            file.mv(join(process.cwd(), "src", "uploads", "Tasks", filename), err => {
                if (err) {
                    console.log(err)
                }
            })
        }

        return {
            status: 201,
            message: "Task created successfully!"
        }
    }

    async getTasks(req, next) {
        const { lesson_id } = req.params
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id inner join payments p on c.id=p.course_id where l.id=$1', [lesson_id])
        if (teacherId !== permission.rows[0].teacher_id && teacherId !== permission.rows[0].student_id) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let tasks = await pool.query('select * from tasks where lesson_id=$1', [lesson_id])

        return {
            status: 200,
            data: tasks.rows
        }
    }

    async updateTask(req, next) {
        const { lesson_id, task_id } = req.params
        const { description } = req.body
        const file = req.files?.file
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let existTask = await pool.query('select * from tasks where id=$1', [task_id])
        if (!existTask.rows.length) {
            return next(new NotFoundError(404, "Not Found!"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lesson_id])
        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        if (description) {
            await pool.query('update tasks set description=$1 where id=$2', [description, task_id])
        }

        if (file) {
            const filename = Date.now() + extname(file.name)
            let fileType = [".avi", ".mov", ".mp4", ".jpeg", ".jpg", ".png", ".svg"]
            if (!fileType.includes(extname(file.name))) {
                next(new UnSupportedMediaError(415, "Invalid file type"))
            }

            await pool.query('update tasks set file=$1 where id=$2', [filename, task_id])

            file.mv(join(process.cwd(), "src", "uploads", "tasks", filename), err => {
                if (err) {
                    console.log(err)
                }
            })
        }

        return {
            status: 200,
            message: "Task updated"
        }
    }

    async deleteTask(req, next) {
        const { lesson_id, task_id } = req.params

        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let existTask = await pool.query('select * from tasks where id=$1', [task_id])
        if (!existTask.rows.length) {
            return next(new NotFoundError(404, "Not Found!"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lesson_id])
        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        await pool.query('delete from tasks where id=$1', [task_id])

        return {
            status: 200,
            message: "Material deleted"
        }
    }
}

const taskService = new TaskService()
export default taskService