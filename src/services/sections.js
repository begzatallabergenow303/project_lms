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

        if(existCourse.rows[0].teacher_id != teacherId){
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
        let teacher = await pool.query('select c.teacher_id from courses c inner join teachers t on c.teacher_id=t.id where c.id=$1', [courseId])
        
        if(teacher.rows[0].teacher_id != teacherId){
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let sections = await pool.query('select * from sections')
        return {
            status: 200,
            data: sections.rows
        }
    }

    async updateSection(req, next) {
        const { sectionId } = req.params
        const { name } = req.body

        let existSection = await pool.query('select * from sections where id=$1', [sectionId])

        if(!existSection.rows.length){
            return next(new NotFoundError(404,"Section Not Found!"))
        }


    }
}

const sectionService = new SectionService
export default sectionService