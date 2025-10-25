import {uploadfile}  from "../controller/filess.js"
import {upload} from "../middleware/files.js"
import express from "express"


const router = express.Router()


router.post("/",upload,uploadfile)

export default router