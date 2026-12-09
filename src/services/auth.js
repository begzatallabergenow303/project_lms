import argon from "argon2"
import pool from "../config/db.js"
import { ConflictError, NotFoundError } from "../utils/errors.js"
import JWT from "jsonwebtoken"

class AuthService {
    async login(req, next) {
        const { phone, password } = req.body

        let existUser = await pool.query('select * from admins where phone=$1', [phone])
        if (!existUser.rows.length) {
            existUser = await pool.query('select * from teachers where phone=$1', [phone])
            if (!existUser.rows.length) {
                existUser = await pool.query('select * from students where phone=$1', [phone])
                existUser.rows[0].role = "student"
                if (!existUser.rows.length) {
                    return next(new NotFoundError(404, "User not found with this phone or password"))
                }
            }
        }

        if (!await argon.verify(existUser.rows[0].password, password)) {
            return next(new NotFoundError(404, "User not found with this phone or password"))
        }

        let users = existUser.rows[0]

        return {
            status: 200,
            message: "You are login!",
            role: users.role,
            accessToken: JWT.sign({ id: users.id, phone: users.phone, role: users.role }, process.env.JWT_SECRET, { expiresIn: "30min" }),
            refreshToken: JWT.sign({ id: users.id, phone: users.phone, role: users.role }, process.env.JWT_SECRET, { expiresIn: "24h" })
        }
    }

    async register(req, next) {
        let { fullname, phone, password, course_id } = req.body
        let existUser = await pool.query('select * from students where phone=$1', [phone])
        if(existUser.rows.length){
            return next(new ConflictError(409, "User already register"))
        }

        const hashPassword = await argon.hash(password)

        let studentId = await pool.query('insert into students(fullname, phone, password) values($1,$2,$3) returning id', [fullname, phone, hashPassword])
        studentId = studentId.rows[0].id

        if (course_id) {
            await pool.query('insert into payments(student_id, course_id) values($1,$2)', [studentId, course_id])
        }

        return {
            status: 201,
            message: "You successfully register!",
            role: "student",
            accessToken: JWT.sign({ id: studentId, phone: phone, role: "student" }, process.env.JWT_SECRET, { expiresIn: "30min" }),
            refreshToken: JWT.sign({ id: studentId, phone: phone, role: "student" }, process.env.JWT_SECRET, { expiresIn: "24h" })
        }
    }
}

const authService = new AuthService()

export default authService