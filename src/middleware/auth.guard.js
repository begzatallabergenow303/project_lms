import { BadrequestError, UnAuthorizationError } from "../utils/errors.js"
import JWT from "jsonwebtoken"
export default (req, res, next) => {
    try {
        const { token } = req.headers

        if (!token) {
            return next(new UnAuthorizationError(401, "Unauthorized!"))
        }

        const user = JWT.verify(token, process.env.JWT_SECRET)
        req.user = user
        return next()
    } catch (error) {
        if (error.name == "JsonWebTokenError"){
            next(new BadrequestError(400, error))
        }
    }
}