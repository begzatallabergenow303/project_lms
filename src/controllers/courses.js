import courseServices from "../services/courses.js";

class CourseControllers{
    async createCourse(req,res,next){
        let resData = await courseServices.createCourse(req, res, next)
        return res.status(resData.status).json(resData)
    }

    async getAllCourses(req,res,next){
        let resData = await courseServices.getAllCourses()
        return res.status(resData.status).json(resData)
    }

    async updateCourse(req,res){
        let resData = await categoryService.updateCourse(req)
        return res.status(resData.status).json(resData)
    }

    async deleteCourse(req,res){
        let resData = await categoryService.deleteCourse(req)
        return res.status(resData.status).json(resData)
    }
}

const courseControllers = new CourseControllers

export default courseControllers