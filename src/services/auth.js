import argon from "argon2"
import pool from "../config/db.js"
import { NotFoundError } from "../utils/errors.js"
import JWT from "jsonwebtoken"

class AuthService {
    async login(req, next) {
        const { phone, password } = req.body

        let existUser = await pool.query('select * from admins where phone=$1', [phone])

        if (!existUser.rows.length) {
            existUser = await pool.query('select * from teachers where phone=$1', [phone])
            if (!existUser.rows.length) {
                return next(new NotFoundError(404, "User not found with this phone or password"))
            }
        }

        if (!await argon.verify(existUser.rows[0].password, password)) {
            return next(new NotFoundError(404, "User not found with this phone or password"))
        }

        let users = existUser.rows[0]

        return {
            status: 201,
            message: "You are login!",
            role: users.role,
            accessToken: JWT.sign({ id: users.id, phone: users.phone, role: users.role }, process.env.JWT_SECRET, { expiresIn: "30min" }),
            refreshToken: JWT.sign({ id: users.id, phone: users.phone, role: users.role }, process.env.JWT_SECRET, { expiresIn: "24h" })
        }
    }
}

const authService = new AuthService()

export default authService