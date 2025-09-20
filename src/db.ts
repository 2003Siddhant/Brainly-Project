import mongoose, { model,Schema } from "mongoose";
import { string } from "zod";
import { required } from "zod/mini";

const UserSchema=new Schema({
    username:{type:String,unique:true},
    password:String,

})
const ContentSchema= new Schema({
    title:String,
    link:String,
    tags:[{type:mongoose.Types.ObjectId,ref:'Tag'}],
    UserId:{type:mongoose.Types.ObjectId,ref:'User',required:true}

})

export const UserModel= model("user",UserSchema)
export const ContentModel=model("content",ContentSchema);

