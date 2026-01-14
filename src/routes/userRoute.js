import express from "express"
import { login, logout, register } from "../controller/userController.js"
import { userValidateSchema, validateUser } from "../validate/userValidate.js"
import { verifiyToken } from "../middleware/tokenVerification.js"
import { hashToken } from "../middleware/hashToken.js"

const userRoute= express.Router()

userRoute.post("/register",validateUser(userValidateSchema),register)
userRoute.get("/verify",verifiyToken)
userRoute.post("/login",login)
userRoute.delete("/logout",hashToken,logout)

export default userRoute