import express from "express"
import fileRouter from "./routers/filess_router.js"

const server = express()
const port = 5000

server.use("/uploads" , express.static("uploads"))
server.use("/api/upload" , fileRouter)

server.listen(port , ()=>{
console.log("server running on port address");

})