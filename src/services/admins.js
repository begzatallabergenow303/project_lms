import pool from "../config/db.js";
import argon from "argon2"

class AdminService{
    async createAdmin(req,res){
        const { fullname, phone, password } = req.body

        const existAdmin = await pool.query('select * from admins where phone=$1', [phone])

        if(existAdmin.rows.length){
            return {
                status:409,
                message:"This admin was created with this phone!"
            }
        }

        const passwordHash = await argon.hash(password)
        await pool.query('insert into admins(fullname, phone, password) values($1,$2,$3)', [fullname,phone,passwordHash])

        return {
            status:201, 
            message: "Admin created successfully!"
        }
    }

    async getAllAdmins(req,res){
        let allAdmins = await pool.query('select id, fullname, phone, photo, status, role, created_at from admins')

        return{
            status: 200,
            data: allAdmins.rows
        }
    }

    async getOneAdmin(req,res){
        const { adminId } = req.params
        
        const existAdmin = await pool.query('select * from admins where id=$1', [adminId])

        if(!existAdmin.rows.length){
            return {
                status: 404,
                message: "Admin not found!"
            }
        }

        let admin = await pool.query('select id, fullname, phone, photo, status, role, created_at from admins where id=$1', [adminId])

        return {
            status: 200,
            data: admin.rows
        }
    }

    async updateAdmin(req){
        const { adminId } = req.params
        const { fullname, phone, password } = req.body
        const  photo  = req.file?.filename

        const existAdmin = await pool.query('select * from admins where id=$1', [adminId])

        if(!existAdmin.rows.length){
            return {
                status: 404,
                message: "Admin not found!"
            }
        }

        let str = ""
        for( let key in req.body){
            str += `${key}='${req.body[key]}',`
        }
        let s = str.split("")
        s.splice(s.length-1,1)
        let res = s.join("")

        await pool.query(`update admins set ${res} where id=$1`,[adminId])

        return{
            status : 200,
            message: "Admin updated successfully!" 
        }
    }

    async deleteAdmin(req,res){
        const { adminId } = req.params

        const existAdmin = await pool.query('select * from admins where id=$1', [adminId])

        if(!existAdmin.rows.length){
            return{
                status:404,
                message: "Admin not found!"
            }
        }

        await pool.query(`update admins set status= 'inactive' where id=$1`, [adminId])

        return{
            status: 200,
            message: "Admin deleted successfully!"
        }
    }
}

const adminService = new AdminService()

export default adminService