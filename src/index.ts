import express from "express";
import {z} from "zod";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserModel } from "./db.js";
const app=express();

app.post("/api/v1/signup",async (req,res)=>{
    const{username,password}=req.body;

    await UserModel.create({
        username,password
    })

    res.json({
        msg:"you have been signed up"
    })
})

app.post("/api/v1/signin",(req,res)=>{

})

app.post("/api/v1/content",(req,res)=>{

})

app.get("/api/v1/content",(req,res)=>{

})

app.delete("/api/v1/content",(req,res)=>{

})

app.post("/api/v1/brain/share",(req,res)=>{
    
})
app.get("/api/v1/brain:shareLink",(req,res)=>{

})
