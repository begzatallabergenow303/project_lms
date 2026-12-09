import { extname, join } from "path"
import fs from "fs"
import pool from "../config/db.js"
import { ForbiddenError, NotFoundError, UnSupportedMediaError } from "../utils/errors.js"
class MaterialService {
    async createMaterial(req, next) {
        const { lesson_id } = req.params
        const { description } = req.body
        const { file } = req.files
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let existMaterial = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lesson_id])
        if (existMaterial.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        const filename = Date.now() + extname(file.name)
        let fileType = [".avi", ".mov", ".mp4", ".jpeg", ".jpg", ".png", ".svg"]
        if (!fileType.includes(extname(file.name))) {
            next(new UnSupportedMediaError(415, "Invalid file type"))
        }

        await pool.query('insert into materials(lesson_id,description,file) values($1,$2,$3)', [lesson_id, description, filename])

        file.mv(join(process.cwd(), "src", "uploads", "materials", filename), err => {
            if (err) {
                console.log(err)
            }
        })

        return {
            status: 201,
            message: "Material created successfully!"
        }
    }

    async getMaterials(req, next) {
        const { lesson_id } = req.params
        let userId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let existMaterial = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id inner join payments p on c.id=p.course_id where l.id=$1', [lesson_id])
        if (userId !== existMaterial.rows[0].teacher_id && userId !== existMaterial.rows[0].student_id) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        let materials = await pool.query('select * from materials where lesson_id=$1', [lesson_id])

        return {
            status: 200,
            data: materials.rows
        }
    }

    async updateMaterial(req, next) {
        const { lesson_id, materialId } = req.params
        const { description } = req.body
        const file = req.files?.file
        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let existMaterial = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lesson_id])
        if (existMaterial.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        if (description) {
            await pool.query('update materials set description=$1 where id=$2', [description, materialId])
        }

        if (file) {
            const filename = Date.now() + extname(file.name)
            let fileType = [".avi", ".mov", ".mp4", ".jpeg", ".jpg", ".png", ".svg"]
            if (!fileType.includes(extname(file.name))) {
                next(new UnSupportedMediaError(415, "Invalid file type"))
            }

            await pool.query('update materials set file=$1 where id=$2', [filename, materialId])

            file.mv(join(process.cwd(), "src", "uploads", "materials", filename), err => {
                if (err) {
                    console.log(err)
                }
            })
        }

        return {
            status: 200,
            message: "Material updated"
        }

    }

    async deleteMaterial(req, next) {
        const { lesson_id, material_id } = req.params

        let teacherId = req.user.id

        let existLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
        if (!existLesson.rows.length) {
            return next(new NotFoundError(404, "Not Found"))
        }

        let existMaterial = await pool.query('select * from lessons l inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where l.id=$1', [lesson_id])
        if (existMaterial.rows[0].teacher_id != teacherId) {
            return next(new ForbiddenError(403, "Forbidden"))
        }

        await pool.query('delete from materials where id=$1', [material_id])

        return {
            status: 200,
            message: "Material deleted"
        }
    }
}

const materialService = new MaterialService()
export default materialService