import sectionService from "../services/sections.js"
class SectionController {
    async createSection(req, res, next) {
        let resData = await sectionService.createSection(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async getAllSections(req, res, next) {
        let resData = await sectionService.getAllSections(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async updateSection(req, res, next) {
        let resData = await sectionService.updateSection(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }

    async deleteSection(req, res, next) {
        let resData = await sectionService.deleteSection(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
    async getSections(req, res, next) {
        let resData = await sectionService.getSections(req, next)
        if (resData) {
            return res.status(resData.status).json(resData)
        }
    }
}

const sectionController = new SectionController()
export default sectionController