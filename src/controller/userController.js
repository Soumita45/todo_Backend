import { verifyMail } from "../emailVerify/verifyMail.js"
import sessionSchema from "../models/sessionSchema.js"
import userSchema from "../models/userSchema.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
    try {
        const { userName, email, password } = req.body
        const existing = await userSchema.findOne({ email })

        if (existing) {
            return res.status(400).json({
                success: false,
                message: "email already exising..."
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await userSchema.create({
            userName,
            email,
            password: hashPassword
        })
        const token = jwt.sign({ id: user._id }, process.env.secretKey, { expiresIn: "30m" });
        verifyMail(token,email)
        user.token = token;
        await user.save();
        return res.status(201).json({
            success: true,
            message: "user register...",
            user
        })


    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const login = async (req, res) => {
     try {
        const { email, password } = req.body;
        const user = await userSchema.findOne({ email: email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access!"
            })
        }
        else {
            const passwordCheck = await bcrypt.compare(password, user.password,);
            if (!passwordCheck) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid credentials!"
                });
            }
            else if (passwordCheck && user.isVerify === true) {

                await sessionSchema.findOneAndDelete({ userId: user._id });

                await sessionSchema.create({ userId: user._id });

                // await sessionSchema.create({ userId: user._id });


                const accessToken = jwt.sign(
                    { id: user._id },
                    process.env.secretKey,
                    {
                        expiresIn: "7d"
                    }
                );
                const refreshToken = jwt.sign(
                    { id: user._id },
                    process.env.secretKey,
                    { expiresIn: "30d" }
                );

                user.isLogin = true;
                await user.save();
                return res.status(200).json({
                    success: true,
                    message: "User logged in successfully!",
                    accessToken: accessToken,
                    refreshToken: refreshToken,
                    user
                })
            }
            else {
                return res.status(200).json({
                    message: "Please verify yourself and then Login!"
                });
            }

        }
    }
   catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

export const logout = async (req, res) => {

    try {
        const existing = await sessionSchema.findOne({ userId: req.userId });
        const user = await userSchema.findById({ _id: req.userId });    
        if (existing) {
            await sessionSchema.findOneAndDelete({ userId: req.userId });
            user.isLogin = false;
            await user.save()
            return res.status(200).json({
                success: true,
                message: "Session successfully ended",
            });
        } else {
            return res.status(404).json({
                success: false,
                message: "User had no session",
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};