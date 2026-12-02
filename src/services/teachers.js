import pool from "../config/db.js";
import argon from "argon2"

class TeachersServices {
    async createTeacher(req, res) {
        const { fullname, phone, password, experience, job, description, site, instagram, telegram, linkedin, facebook, github } = req.body

        const existTeacher = await pool.query('select * from teachers where phone=$1', [phone])

        if (existTeacher.rows.length) {
            return {
                status: 409,
                message: "Teacher already created!"
            }
        }

        const hashPassword = await argon.hash(password)
        await pool.query('insert into teachers(fullname, phone, password, experience, job, description, site, instagram, telegram, linkedin, facebook, github) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)', [fullname, phone, hashPassword, experience, job, description, site, instagram, telegram, linkedin, facebook, github])

        return {
            status: 200,
            message: "Teacher created successfully!"
        }
    }

    async getAllTeachers() {
        let allTeachers = await pool.query('select id, fullname, phone, photo, status, role, experience, job, description, site, instagram, telegram, linkedin, facebook, github, created_at from teachers')

        return {
            status: 200,
            data: allTeachers.rows
        }
    }

    async getOneTeacher(req, res) {
        const { teacherId } = req.params

        const existTeacher = await pool.query('select * from teachers where id=$1', [teacherId])

        if (!existTeacher.rows.length) {
            return {
                status: 404,
                message: "Teacher not founded!"
            }
        }

        let teacher = await pool.query('select id, fullname, phone, photo, status, role, experience, job, description, site, instagram, telegram, linkedin, facebook, github, created_at from teachers where id=$1', [teacherId])


        return {
            status: 200,
            data: teacher.rows
        }
    }

    async updateTeacher(req){
        const { teacherId } = req.params
        const { fullname, phone, password, job, experience, description } = req.body
        const photo = req.file?.filename
        const existTeacher = await pool.query('select * from teachers where id=$1', [teacherId])

        if (!existTeacher.rows.length) {
            return {
                status: 404,
                message: "Teacher not founded!"
            }
        }

        let str = ""
        for( let key in req.body){
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length-1,1)
        let res = s.join("")

        await pool.query(`update teachers set ${res} where id=$1`, [teacherId])

        return {
            status: 200,
            message: "Teacher updated successfully!"
        }
    }

    async deleteTeacher(req,res){
        const { teacherId } = req.params

        const existTeacher = await pool.query('select * from teachers where id=$1', [teacherId])

        if (!existTeacher.rows.length) {
            return {
                status: 404,
                message: "Teacher not founded!"
            }
        }

        await pool.query(`update teachers set status= 'inactive' where id=$1`, [teacherId])

        return {
            status: 200,
            message: "Teacher deleted successfully!"
        }
    }
}

const teacherService = new TeachersServices

export default teacherService