import express from "express";
import { registeredUser,homePage,emailVerify,login, passwordChange,getMe, linkReset,emailReset } from "../Controller/user.controller.js";


const router = express.Router();
router.post("/register", registeredUser)
router.get("/verify/:tokenPara",emailVerify)
router.get("/login",login)
router.get("/pchange",passwordChange)
router.get("/reset",emailReset)
router.get("/resetLink/:pr_token",linkReset)
router.get("/getme",getMe)
router.get("/", homePage)
export default router;