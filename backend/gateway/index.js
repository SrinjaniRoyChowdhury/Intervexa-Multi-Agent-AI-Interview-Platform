import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config()
import proxy from "express-http-proxy"
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { getCurrentUser } from "./controllers/user.controller.js";
import isAuth from "./middleware/isAuth.js";
import { proxyWithHeader } from "./utils/pwoxyWithHeader.js";

const app=express()
app.use(express.json())

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(morgan("dev"))
app.use(cookieParser())

const PORT= process.env.PORT || 6000

app.get("/", (req,res)=>{
    res.send("Hello from Gateway!")
})

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL))
app.use("/api/resume", isAuth, proxyWithHeader(process.env.RESUME_SERVICE_URL))
app.use("/api/interview", isAuth, proxyWithHeader(process.env.INTERVIEW_SERVICE_URL))
app.get("/api/me", isAuth , getCurrentUser)

app.listen(PORT, ()=> {
    console.log(`Gateway started at PORT ${PORT}`)
})