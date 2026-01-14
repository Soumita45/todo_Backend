import express from "express"
import dotenv from "dotenv/config"
import { dbConnection } from "./src/config/dbConnection.js"
import userRoute from "./src/routes/userRoute.js"
import todoRoute from "./src/routes/todoRoute.js"



const app=express()
const port=process.env.port || 8000

dbConnection()

app.use(express.json())
app.use("/user",userRoute)
app.use("/todo",todoRoute)

app.listen(port,()=>{
    console.log(`port number ${port}`)
})