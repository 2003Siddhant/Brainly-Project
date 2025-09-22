import express from "express";
// import {z} from "zod";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { ContentModel, LinkModel, UserModel } from "./db.js";
const app=express();
import { jwt_password } from "./config.js";
import { authmiddleware } from "./middlewre.js";
import { random } from "./util.js";
app.use(express.json());


app.post("/api/v1/signup",async (req,res)=>{
    try{

        // const parsed = signupSchema.safeParse(req.body);
        // if (!parsed.success) {
        // return res.status(411).json({
        //     error: "Error in inputs",
        //     details: parsed.error.flatten(),
        // });
    // }

        const{username,password}=req.body;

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

app.post("/api/v1/signin",async (req,res)=>{

    try{
        
        const {username,password}=req.body;
        const user=await UserModel.findOne({username});

        if(!user){
            return res.status(403).json({msg:"invalid username"});
        }
        if(!user.password){
            return res.status(500).json({msg:"user password is missing"})
        }

        const pass=await bcrypt.compare(password,user.password);
        if(!pass){
            return res.status(403).json({msg:"invalid username or password"});
        }

        const token=jwt.sign({
            id:user._id
        },jwt_password);

        return res.status(200).json({
            msg:"you have been signed in",
            token
        })

    }
    catch(err){
        console.error("Signin error:", err);
        return res.status(500).json({
        error: "Server error",
        });
    }
})

app.post("/api/v1/content",authmiddleware,async (req,res)=>{
    const {type,link}=req.body;

    await ContentModel.create({
        link,
        type,
        title:req.body.title,
        UserId:req.userId,
        tags:[]
    })
})

app.get("/api/v1/content",authmiddleware,async (req,res)=>{
     const userId = req.userId;
    const content = await ContentModel.find({
        userId: userId
    }).populate("userId", "username")
    res.json({
        content
    })
})

app.delete("/api/v1/content",authmiddleware,async(req,res)=>{
    const contentId = req.body.contentId;

    await ContentModel.deleteMany({
        contentId,
        userId: req.userId
    })

    res.json({
        message: "Deleted"
    })
})

app.post("/api/v1/brain/share", authmiddleware, async (req, res) => {
    const share = req.body.share;
    if (share) {
            const existingLink = await LinkModel.findOne({
                userId: req.userId
            });

            if (existingLink) {
                res.json({
                    hash: existingLink.hash
                })
                return;
            }
            const hash = random(10);
            await LinkModel.create({
                userId: req.userId,
                hash: hash
            })

            res.json({
                hash
            })
    } else {
        await LinkModel.deleteOne({
            userId: req.userId
        });

        res.json({
            message: "Removed link"
        })
    }
})

app.get("/api/v1/brain/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;

    const link = await LinkModel.findOne({
        hash
    });

    if (!link) {
        res.status(411).json({
            message: "Sorry incorrect input"
        })
        return;
    }
    // userId
    const content = await ContentModel.find({
        userId: link.userId
    })

    console.log(link);
    const user = await UserModel.findOne({
        _id: link.userId
    })

    if (!user) {
        res.status(411).json({
            message: "user not found, error should ideally not happen"
        })
        return;
    }

    res.json({
        username: user.username,
        content: content
    })

})

app.listen(3000);
