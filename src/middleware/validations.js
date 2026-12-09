import Joi from "joi";

export default {
    createAdmin: (req, res, next) => {
        let validAdmin = Joi.object({
            fullname: Joi.string().min(3).required(),
            phone: Joi.string().pattern(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/).required(),
            password: Joi.string().min(8).max(20).required()
        })

        const { error } = validAdmin.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateAdmin: (req, res, next) => {
        let updateAdmin = Joi.object({
            fullname: Joi.string().min(3),
            phone: Joi.string().pattern(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/),
            password: Joi.string().min(8).max(20)
        })

        const { error } = updateAdmin.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createTeacher: (req, res, next) => {
        let createTeacher = Joi.object({
            fullname: Joi.string().min(3).required(),
            phone: Joi.string().pattern(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/).required(),
            password: Joi.string().min(8).max(20).required()

        })

        const { error } = createTeacher.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateTeacher: (req, res, next) => {
        let updateTeacher = Joi.object({
            fullname: Joi.string().min(3),
            phone: Joi.string().pattern(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/),
            password: Joi.string().min(8).max(20),
            job: Joi.string().min(2),
            experience: Joi.number(),
            description: Joi.string().max(200)
        })

        const { error } = updateTeacher.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createCourse: (req, res, next) => {
        let createCourse = Joi.object({
            name: Joi.string().min(2).required(),
            description: Joi.string().max(256),
            level: Joi.string().required(),
            price: Joi.number().positive().required(),
            category_id: Joi.number().positive().integer()
        })

        const { error } = createCourse.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateCourse: (req, res, next) => {
        let updateCourse = Joi.object({
            name: Joi.string().min(2),
            description: Joi.string().max(256),
            level: Joi.string(),
            price: Joi.number().positive(),
            category_id: Joi.number().positive().integer()
        })

        const { error } = updateCourse.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createCategory: (req, res, next) => {
        let createCategory = Joi.object({
            name: Joi.string().min(2).required()
        })

        const { error } = createCategory.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateCategory: (req, res, next) => {
        let updateCategory = Joi.object({
            name: Joi.string().min(2)
        })

        const { error } = updateCategory.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createSection: (req, res, next) => {
        let createSection = Joi.object({
            course_id: Joi.number().positive().integer().required(),
            name: Joi.string().min(2).required()
        })

        const { error } = createSection.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateSection: (req, res, next) => {
        let updateSection = Joi.object({
            course_id: Joi.number().positive().integer(),
            name: Joi.string().min(2)
        })

        const { error } = updateSection.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    loginValid: (req, res, next) => {
        let loginValid = Joi.object({
            phone: Joi.string().pattern(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/).required(),
            password: Joi.string().min(8).max(20).required()
        })

        const { error } = loginValid.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    registerValid : (req, res, next) => {
        let regValid = Joi.object({
            phone: Joi.string().pattern(/^\+998(33|50|55|77|88|90|91|93|94|95|97|98|99)\d{7}$/).required(),
            password: Joi.string().min(8).max(20).required()
        })

        const { error } = regValid.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createExam : (req,res,next) => {
        let createExam = Joi.object({
            questions : Joi.string().max(200).required(),
            variant_a: Joi.string().required(),
            variant_b: Joi.string().required(),
            variant_c: Joi.string().required(),
            variant_d: Joi.string().required(),
            answer : Joi.string().required()
        })

        const { error } = createExam.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateExam : (req,res,next) => {
        let updateExam = Joi.object({
            questions : Joi.string().max(200),
            variant_a: Joi.string(),
            variant_b: Joi.string(),
            variant_c: Joi.string(),
            variant_d: Joi.string(),
            answer : Joi.string()
        })

        const { error } = updateExam.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createLesson : (req,res,next) => {
        let createLesson = Joi.object({
            section_id : Joi.number().positive().integer().required(),
            name: Joi.string().min(2).required(),
            description: Joi.string().max(256).required(),
        })

        const { error } = createLesson.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateLesson : (req,res,next) => {
        let updateLesson = Joi.object({
            section_id : Joi.number().positive().integer(),
            name: Joi.string().min(2),
            description: Joi.string().max(256),
        })

        const { error } = updateLesson.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createMaterial : (req,res,next) => {
        let createMaterial = Joi.object({
            drscription : Joi.string().max(256)
        }) 

        const { error } = createMaterial.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateMaterial : (req,res,next) => {
        let updateMaterial = Joi.object({
            drscription : Joi.string().max(256)
        }) 

        const { error } = updateMaterial.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    createTask : (req,res,next) => {
        let createTask = Joi.object({
            drscription : Joi.string().max(256).required()
        }) 

        const { error } = createTask.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    },

    updateTask : (req,res,next) => {
        let updateTask = Joi.object({
            drscription : Joi.string().max(256)
        }) 

        const { error } = updateTask.validate(req.body)

        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        return next()
    }
}