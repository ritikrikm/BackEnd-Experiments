import User from "../../Model/user.model.js";
import bcrypt from "bcrypt"
import crypto from "crypto"
import {emailFn} from '../../utils/email.js'
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser";
import { PrismaClient } from "@prisma/client";

const userService = ()=>{ 
    const prisma = new PrismaClient();
    const registerUser = async({name , email , password})=>{
        if(!name || !email || !password)return {success:false , message:"all fields are required"}
        console.log("one verification");
       //const existingUser1 = await User.findOne({email})
       const existingUser = await prisma.user.findUnique({
        where:{
            email:email
        }

       })
       console.log("two verification");
       if(existingUser)return {success:false , message:"User already exists"}
       const passwordToken = crypto.randomBytes(32).toString("hex");
    //    const newUser1 = await User.create({
    //     name,
    //     email,
    //     password,
    //     verificationToken:passwordToken
    //    })
       const newUser = await prisma.user.create({
        data:{
            name,
            email,
            password:bcrypt.hash(password, 10),
            verificationToken:passwordToken
        }
       })
        console.log(newUser.email);
            try {
                emailFn({newUser,passwordToken})
            } catch (error) {
                console.log("Error catched from sending email" , email);
            }

        return {success:true , message:"User Registered"}
    }
    const emailVerify = async({tokenPara})=>{
        if(!tokenPara || typeof tokenPara !== "string") return {success:false , message:"Incorrect Token"}
        //const isUser1 = await User.findOne({verificationToken:tokenPara})
        const isUser = await prisma.user.findFirst({
            where:{
                verificationToken:tokenPara
            }
        })
        if(!isUser) return {success:false , message:"User not found"}
        console.log(isUser);
        await prisma.user.updateMany({
            where:{
                verificationToken:tokenPara
            },
            data:{
                isVerified : true,
                verificationToken : null
            }
        })

        // await isUser.save();
        return {success:true , message:"Email Verified."}
        
    
    }
    const login = async({email,password,resp})=>{
        //get the data
        //validate the data
        //validate  existence with DB 
        //valiate email verification
        //validdation password
        //token generation
        //success
    

        if(!email || !password)  return { success: false, message: "Input fields are incorrect" };
        // const checkUser1 = await User.find({email:email}); //taken userarray(users) having same email
        const checkUser =  await prisma.user.findMany({
            where:{
                email:email
            }
        })
        
        const id = checkUser[0].id;
        const name = checkUser[0].name;
        const role = checkUser[0].role;
        if(!checkUser[0])  return { success: false, message: "User not exists" };
        if(checkUser[0].password.length < 7 )  return { success: false, message: "Password incorrect" };
        const isMatch = await bcrypt.compare(password, checkUser[0].password);
        if (!isMatch) return { success: false, message: "Password incorrect" };
        if(!checkUser[0].isVerified)  return { success: false, message: "Verify your email please" };



        const token = jwt.sign({ 
            id:checkUser[0]._id,
            email:checkUser[0].email,
            
         },"sshhh");

         const cookieOptions = {
         httpsOnly:true,
         secure:true,
         maxAge:24 *60 * 60
         }
         resp.cookie('token' , token,cookieOptions )
        return { success: true, message: "Login Success",token,user:{
            id:id,
            name:name,
            role:role
        } };
    
    }
    const reset = async({email})=>{
        if(!email) return { success: false, message: "Email fields incorrect" };

      //  const user1 = await userModel.findOne({email:email})
        const user = await prisma.user.findUnique({
            where:{
                email:email
            }
        })
        if(!user)return { success: false, message: "user dont exists" };

        const token = crypto.randomBytes(32).toString("hex");
        await prisma.user.update({
            where:{
                email:email
            },
            data:{
                passwordResetToken :token,
                passwordResetExpiry : new Date(Date.now() + 60 * 60 * 1000)
            }
        })
        // user.passwordResetToken = token;
        // user.passwordResetExpiry = new Date(Date.now() + 60 * 60 * 1000)
        // await user.save();
        try {
            emailFn({email, token});
        } catch (error) {
            console.log("error in email sending")
        }
        return  { success: true, message: "Email has been sent to your email" };
      
    }
    const resetLink = async({pr_token,newPass})=>{
        console.log("toke is " + newPass);
        if(!pr_token ) return { success: true, message: "Token is incorrect" };
        // const user1 = await userModel.findOne({passwordResetToken:pr_token})
        const user = await prisma.user.findFirst({
            where:{
                passwordResetToken:pr_token
            }
        })
        
        if(!user) return  { success: true, message: "User do not exist/token invalud" }; 
        // Sample dry run in hours:
        // Let's say current time is 2:00 PM.
        // user.passwordResetExpiry = Date.now() + 1 hour = 3:00 PM.
        // If user clicks the link at 2:30 PM, 3:00 PM > 2:30 PM => token valid.
        // If user clicks the link at 3:01 PM, 3:00 PM > 3:01 PM => false => token expired.
        if (!user.passwordResetExpiry || user.passwordResetExpiry < Date.now()) {
            return { success: true, message: "Reset token has expired" }; 
        }
        await prisma.user.updateMany({
            where:{
                passwordResetToken:pr_token
            },
            data:{
                password : newPass,
                passwordResetToken : null,
                passwordResetExpiry : null
            }
        })
        // user.password = newPass;
        // user.passwordResetToken = undefined
        // user.passwordResetExpiry = undefined
        // await user.save();
        return  { success: true, message: "Password has been changed" }; 
        
    }
    const getMe = async()=>{

    }
    const passChange = async({email ,oldPass , newPass})=>{
        if(!email || !oldPass || !newPass)  return { success: false, message: "Input fields are incorrect" };
        const checkUser = await User.findOne({email:email});
        if(!checkUser)  return { success: false, message: "User not exists" };
        const isMatch = await bcrypt.compare(oldPass, checkUser.password);
        if(!isMatch) return { success: false, message: "Old password is incorrect" };

        checkUser.password = newPass;
        await checkUser.save();
        return { success: true, message: "Password Change Success" };
    }

return {registerUser,emailVerify,login,passChange,reset,resetLink}
}
export {userService}