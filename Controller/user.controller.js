import express from "express";
import  jwt  from "jsonwebtoken";
import { userService } from "../Service/auth/user.service.js";


const registeredUser = async (req,res) => {
    //get the data from body
    //validate the data
    //check if user alredy exists
    //save it to DB with a random token
    //then send a link over email to the user for verifying the email
    
    
   try {
    const {name , email , password} = req.body;
    console.log(name)
    const response = await userService().registerUser({name,email,password});
    if(response) return res.status(200).json({
        message: response.message
    });
   } catch (error) {
    console.log("error while reigsteration" , error)
    return res.status(500).json({ message: "Internal server error" });
   }

   
}

const emailReset = async(req,res)=>{
    try {
        const {email} = req.body;
        const response = await userService().reset({email})
        if(response) return res.status(200).json({
            message: response.message
        });
    } catch (error) {
        console.log("error while verifying" , error)
        return res.status(500).json({ message: "Internal server error" });
    }
   
    

}
const linkReset = async(req,res)=>{
    try {
        const {newPass} = req.body;
        const {pr_token} = req.params;
        const response = await userService().resetLink({pr_token,newPass})
        if(response) return res.status(200).json({
            message: response.message
        });
    } catch (error) {
        console.log("error while verifying" , error)
        return res.status(500).json({ message: "Internal server error" });
    }
   
    

}
const emailVerify = async(req,res)=>{
    try {
        const {tokenPara} = req.params;
        const response = await userService().emailVerify({tokenPara})
        if(response) return res.status(200).json({
            message: response.message
        });
    } catch (error) {
        console.log("error while verifying" , error)
        return res.status(500).json({ message: "Internal server error" });
    }
   
    

}
const login = async(req,res)=>{
    //get the data
    //validate the data
    //validate  existence with DB 
    //valiate email verification
    //validdation password
    //success
try {
    const {email , password} = req.body;
    const resp = res;
    const response = await userService().login({email , password,resp});

    if(response) return res.status(200).json({
        message: response.message,
        token:response.token,
        user:response.user
    });
    console.log(token);
} catch (error) {
    console.log("error while Login" , error)
    return res.status(500).json({ message: "Internal server error" });
}


}
const logout = async(req , res) =>{
    console.log(req.cookies)
   try {
     req.cookies("token" , "");
   } catch (error) {
    console.log("logout error");
   }
}
const passwordChange = async(req,res)=>{
    try {
        const {name , oldPass , newPass} = req.body;
        const response = await userService().passChange({name , oldPass , newPass});
        if(response) return res.status(200).json({
            message: response.message
        });
    } catch (error) {
        console.log("error while Login" , error)
        return res.status(500).json({ message: "Internal server error" });
    }
}
//middleware //reset || forgot password also try using SQL
const getMe = async(req,res)=>{
    try {
        const token = req.cookies.token;
        if(!token) return res.status(401).json({message:"token error"})
        console.log(token)
        const decoded = jwt.verify(token, 'sshhh');
        return res.status(200).json({message:decoded})
    } catch (error) {
        console.log("error while Login" , error)
        return res.status(500).json({ message: "Internal server error" });
    }


    }
const homePage = async(req,res)=>{
res.send("HomePage")
}



export {registeredUser,homePage,emailVerify,login,passwordChange,getMe,logout,emailReset,linkReset};