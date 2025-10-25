import multer from "multer";
import fs from "fs"
import path from "path"
import {fileURLToPath} from "url"

const _filename = fileURLToPath(import.meta.url)
const _dirname = path.dirname(_filename)

// finding is existing file or not 

const existing = path.join(_dirname , "../uploads")

if(!fs.existsSync(existing)){
    fs.mkdirSync(existing)
}


//  storing the values to the local disk or servers and the converting images to png/etc then giving the image name like math randoms 


const storage = multer.diskStorage({
    destination : (req, file , callback)=>{
    callback(null , existing)
    },

   filename : (req ,file , callback)=>{
    const unique = Date.now() + "-" + Math.round(Math.random()*1e9)
    const ext = path.extname(file.originalname)
    callback(null , file.fieldname + "-" + unique + ext)
   }

})

// testing is valid type only accept jpeg jpg and png 


const fileFilter = (req ,file , callback)=>{
 const type =  /jpeg|jpg|png/
 const ext = type.test(path.extname(file.originalname).toLowerCase())
 const mime = type.test(file.mimetype)
 if(ext&&mime){
    callback(null,true)
 }else{
    callback(new Error ("only jpeg | png or jpg allowed"))
 }

}

// creating the uploading requirements

export const upload = multer({
  storage ,
  limits : {fileSize : 2* 1024 * 1024 } ,
  fileFilter

}).single("image")

