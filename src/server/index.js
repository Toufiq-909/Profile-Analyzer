import express from "express"
const app=express();
import mongoose from "mongoose";
import  {analyze} from "./handler.js"
import passport from "passport";//
import cors from"cors";
import "./auth.js";
import dotenv from "dotenv";
dotenv.config();
let a=async ()=>{
    console.log("asdfasdf");
    await mongoose.connect(process.env.mon);
    app.listen(3000,()=>{
    console.log("Im running")
})

}
a();

app.use(express.json());
app.use(cors());
app.use(passport.initialize());
app.get("/google",passport.authenticate("google",{
    scope:["profile","email"],
     session: false
}))
app.get("/oauth2/redirect/google",
  passport.authenticate("google", {
    failureRedirect: `${process.env.path2}/`,
    session: false
  }),
  (req, res) => {
    const token = req.user.token
   
    res.redirect(`${process.env.path2}/dashboard?token=${token}`)
  }
)
app.post("/analyze",analyze)

