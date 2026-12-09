import pool from "../config/db.js"
import { NotFoundError, ForbiddenError, ConflictError } from "../utils/errors.js"

class ExamServices {
    async createExam(req, next) {
        const { lessonId } = req.params
        const { questions, variant_a, variant_b, variant_c, variant_d, answer } = req.body
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lessonId])
        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let existExam = await pool.query('select * from exams where lesson_id=$1', [lessonId])
        if (existExam.rows.length) {
            return next(new ConflictError(409, "Exam already given!"))
        }

        await pool.query('insert into exams(lesson_id,questions, variant_a, variant_b, variant_c, variant_d, answer) values($1,$2,$3,$4,$5,$6,$7)', [lessonId, questions, variant_a, variant_b, variant_c, variant_d, answer])
        return {
            status: 201,
            message: "Exam created!"
        }
    }

    async getExams(req, res) {
        const { lessonId } = req.params
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id inner join payments p on c.id=p.course_id where l.id=$1', [lessonId])
        if (teacherId !== permission.rows[0].teacher_id && teacherId !== permission.rows[0].student_id) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let exams= await pool.query('select * from exams where lesson_id=$1', [lessonId])
        return{
            status:200,
            data: exams.rows
        }
    }

    async updateExam(req,next){
        const { lessonId } = req.params
        const { questions, variant_a,variant_b,variant_c,variant_d,answer } = req.body
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lessonId])
        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let str = ""
        for( let key in req.body){
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length-1,1)
        let res = s.join("")

        await pool.query(`update exams set ${res} where lesson_id=$1`, [lessonId])

        return{
            status: 200,
            message: "Exam updated!"
        }
    }

    async deleteExam(req,next){
        const { lessonId } = req.params
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lessonId])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let permission = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lessonId])
        if (permission.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        await pool.query('delete from exams where lesson_id=$1', [lessonId])
        return{
            status:200,
            message: "Exam deleted"
        }
    }
}

const examService = new ExamServices
export default examService