import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./utils/db.js"
import prismadb from "./utils/prismadb.js"
import router from "./Routes/user.routes.js"
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();

app.use(cors({
origin: "http://localhost",
methods: ["GET", "POST", "DELETE"]
}));

app.use(express.json()); //express accepting json values
app.use(express.urlencoded({ extended: true })); //any value in the url
app.use(cookieParser())
const PORT = process.env.PORT ||3000;


 
app.get("/ritik", (req,res)=>{
    res.send("Hi,its official Ritik")
})


// db();
prismadb()
app.use("/api/v1/users" , router);
app.listen(PORT,()=>{
    console.log("I am listening" , PORT);
})