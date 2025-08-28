//data base connection to monog DB
import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config();
const uri = process.env.URI;

const db = ()=>{
    mongoose.connect(uri)
    .then(()=>{
        console.log("Connected");
    })
    .catch(()=>{
        console.log("Error");
    })
}
export default db;