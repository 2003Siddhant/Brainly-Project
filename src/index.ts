import express from "express";
import {z} from "zod";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { UserModel } from "./db.js";
const app=express();
app.use(express.json());

// zod validation
const signupSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(10, "Username must not exceed 10 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, underscores allowed"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(20, "Password must not exceed 20 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[0-9]/, "Must contain at least one number")
    .regex(/[@$!%*?&]/, "Must contain at least one special character"),
});
app.post("/api/v1/signup",async (req,res)=>{
    try{

        const parsed = signupSchema.safeParse(req.body);
        if (!parsed.success) {
        return res.status(411).json({
            error: "Error in inputs",
            details: parsed.error.flatten(),
        });
    }

        const{username,password}=parsed.data;

        const existing=await UserModel.findOne({username});
        if(existing){
            return res.status(403).json({error:"user already exist with these username"});
        }

        const hashedpassw=await bcrypt.hash(password,10);
        await UserModel.create({
            username,password:hashedpassw
        })

        res.status(200).json({
            msg:"you have been signed up"
        })
    }catch(err){
         console.error("Signup error:", err);
        return res.status(500).json({
        error: "Server error",
    });
    }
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
