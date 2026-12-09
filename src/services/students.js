import pool from "../config/db.js"

class StudentServices {
    async getMyCourses(req,next){
        let studentId = req.user.id 

        let courses = await pool.query(`select c.name, c.banner, json_build_object('photo', t.photo, 'fullname', t.fullname) as teachers from payments p inner join courses c on p.course_id=c.id inner join teachers t on c.teacher_id=t.id where p.student_id=$1`, [studentId])

        return {
            status: 200,
            dats: courses.rows
        }
    }
}

const studentService = new StudentServices()
export default studentService