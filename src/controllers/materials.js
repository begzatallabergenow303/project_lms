import materialService from "../services/materials.js"

class MaterialController {
    async createMaterial(req, res, next) {
        let resData = await materialService.createMaterial(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async getMaterials(req,res,next){
        let resData = await materialService.getMaterials(req,next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async updateMaterial(req,res,next){
        let resData = await materialService.updateMaterial(req,next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async deleteMaterial(req,res,next) {
        let resData = await materialService.deleteMaterial(req,next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const materailController = new MaterialController()
export default materailController