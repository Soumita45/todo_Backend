import express from "express"
import { hashToken } from "../middleware/hashToken.js"
import { createTodo, deleteTodo, getAllTodo, updateTodo } from "../controller/todoController.js"



const todoRoute= express.Router()

todoRoute.post("/create",hashToken,createTodo)
todoRoute.get("/getAll",hashToken,getAllTodo)
todoRoute.delete("/delete/:id",hashToken,deleteTodo)
todoRoute.put("/update/:id",hashToken,updateTodo)

export default todoRoute