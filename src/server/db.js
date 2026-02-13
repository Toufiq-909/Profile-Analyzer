import mongoose from "mongoose"
let userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:true,
        required:true,
    },
     googleId: {
            type: String,
            sparse: true,
        }
    ,email:{
        type: String,
            required: true,
            unique: true
    },
    avatar:{
        type:String
    }
})
export let usermodel=mongoose.model("user",userSchema)