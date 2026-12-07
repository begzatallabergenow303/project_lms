import pool from "../config/db.js"
import { NotFoundError, ConflictError, ForbiddenError } from "../utils/errors.js"

class SectionService {
    async createSection(req, next) {
        const { course_id, name } = req.body
        let teacherId = req.user.id

        const existCourse = await pool.query('select * from courses where id=$1', [course_id])

        if (!existCourse.rows.length) {
            return next(new NotFoundError(404, "This course not found!"))
        }

        if (existCourse.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let existSection = await pool.query('select * from sections where name=$1 and course_id=$2', [name, course_id])

        if (existSection.rows.length) {
            return next(new ConflictError(409, "This section was created with this name!"))
        }

        await pool.query("insert into sections(course_id,name) values($1,$2)", [course_id, name])

        return {
            status: 201,
            message: "Section created successfully!"
        }
    }

    async getAllSections(req, next) {
        const { courseId } = req.params
        const teacherId = req.user.id

        const existcourse = await pool.query('select * from courses where id=$1', [courseId])
        if (!existcourse.rows.length) {
            return next(new NotFoundError(404, "Course not found!"))
        }

        if (existcourse.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        const sections = await pool.query('select * from sections where course_id=$1', [courseId])

        return {
            status: 200,
            data: sections.rows
        }
    }

    async updateSection(req, next) {
        const { courseId } = req.params
        const { sectionId, name } = req.body
        let teacherId = req.user.id

        const existCourse = await pool.query('select * from courses where id=$1', [courseId])

        if (!existCourse.rows.length) {
            return next(new NotFoundError(404, "Course not found!"))
        }

        if (existCourse.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let existSection = await pool.query('select * from sections where id=$1 and course_id=$2', [sectionId, courseId])

        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Not found!"))
        }

        await pool.query('update sections set name=$1 where id=$2', [name, sectionId])

        return {
            status: 200,
            message: "Section name updated successfully!"
        }
    }

    async deleteSection(req, next) {
        const { courseId } = req.params
        const { sectionId } = req.body
        let teacherId = req.user.id

        const existCourse = await pool.query('select * from courses where id=$1', [courseId])

        if (!existCourse.rows.length) {
            return next(new NotFoundError(404, "Course not found!"))
        }

        if (existCourse.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let existSection = await pool.query('select * from sections where id=$1 and course_id=$2', [sectionId, courseId])

        if (!existSection.rows.length) {
            return next(new NotFoundError(404, "Not found!"))
        }

        await pool.query('delete from sections where id=$1', [sectionId])
        return {
            status: 200,
            message: "Section deleted"
        }
    }
}

const sectionService = new SectionService
export default sectionService