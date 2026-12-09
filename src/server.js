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
app.use(express.static(join(process.cwd(),"src","uploads")))
app.use(fileUpload())
app.use(appRouter)

app.use((err,req,res,next) => {
    console.log(err)
    if(err.status < 500){
        console.log(err)
        return res.status(err.status).json({
            status: err.status,
            message: err.message
        })
    }else {
        fs.appendFileSync(join(process.cwd(),"src","log","logger.txt"),`
[${new Date().toLocaleString()}_${req.method}_${req.url}_${error.name}_${error.message}]\n
        `)
        return res.status(err.status).json({
            status: err.status,
            message: "Internal server error"
        })
    }
})
app.listen(process.env.PORT, () => console.log("Server ishlayabdi..."))