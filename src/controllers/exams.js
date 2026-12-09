import examService from "../services/exams.js"

class ExamController{
    async createExam(req,res,next){
        let resData = await examService.createExam(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }

    async getExams(req,res,next){
        let resData = await examService.getExams(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async updateExam(req,res,next){
        let resData = await examService.updateExam(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async deleteExam(req,res,next){
        let resData = await examService.deleteExam(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    
}

const examController = new ExamController()
export default examController