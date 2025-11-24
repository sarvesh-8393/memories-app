import mongoose from "mongoose";

const userSchema=mongoose.Schema({
    name:String,
    username:String,
    password:String,

});

const userModel=mongoose.model("userModel",userSchema);

export default userModel;