import express from "express"
import appRouter from "./routers/index.js"
import fileUpload from "express-fileupload"
import fs from "fs"
import { configDotenv } from "dotenv"
import { error } from "console"
import { join } from "path"
configDotenv()

const app = express()

app.use(express.json())
app.use(fileUpload())
app.use(appRouter)

app.use((error,req,res,next) => {
    if(error.status < 500){
        return res.status(error.status).json({
            status: error.status,
            message: error.message
        })
    }else {
        fs.appendFileSync(join(process.cwd(),"src","log","logger.txt"),`
[${new Date().toLocaleString()}_${req.method}_${req.url}_${error.name}_${error.message}]\n
        `)
        return res.status(error.status).json({
            status: error.status,
            message: "Internal server error"
        })
    }
})
app.listen(process.env.PORT, () => console.log("Server ishlayabdi..."))