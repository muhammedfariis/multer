
export const uploadfile = async (req ,res)=>{
 
  try{

 if(!req.file){
    return res.status(401).json({messege : "file not accepted"})
 }

 return res.status(200).json({
  messege : "file successfully added",
  file : req.file

 })
 
  }catch(err){
    return res.status(500).json({messege : "internal server errror"})
  }


}