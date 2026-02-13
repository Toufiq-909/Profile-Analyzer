import dotenv from "dotenv";
import { usermodel } from "./db.js";
import passport from "passport";
import { Strategy } from "passport-google-oauth20";
import jwt from "jsonwebtoken"
dotenv.config();
console.log(process.env.path7);
console.log(process.env.google_scret);
console.log(process.env.google_client);
passport.use(new Strategy({
    clientID:process.env.google_client,
    clientSecret:process.env.google_scret,
    callbackURL:process.env.path7

},async(accessToken,refreshToken,profile,done)=>{
    try
    {
        let user=await usermodel.findOne({googleId:profile.id});
        let token;
    if(!user)
    {
       user=await usermodel.create({
            username:profile.displayName,
            googleId:profile.id,
            email:profile.emails[0].value,
            avatar:profile.photos[0].value,
        })
        
    }
     token=jwt.sign({id:profile.id},process.env.jwt)
         
    return done(null,{user:user,token:token})
    }
    catch(e)
    {
        console.log(e);
        return done(e);
    }
})
)
export default passport