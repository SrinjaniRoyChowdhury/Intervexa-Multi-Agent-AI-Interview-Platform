import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./configs/db.js";
dotenv.config()
import dns from "dns" 
dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])


const app=express()

const PORT= process.env.PORT || 6000

app.get("/", (req,res)=>{
    res.send("Hello from Auth-Service!")
})



app.listen(PORT, ()=> {
    console.log(`Auth-Service started at PORT ${PORT}`)
    connectDB()
})