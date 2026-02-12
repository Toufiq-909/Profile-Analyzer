import express from "express"
const app=express();
import  {analyze} from "./handler.js"
app.use(express.json());
app.post("/analyze",analyze)
app.listen(3000,()=>{
    console.log("Im running")
})