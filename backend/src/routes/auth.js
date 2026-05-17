import express from "express"
import { login, logout, signup, updateProfile } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { arcjetProtection } from "../middleware/arcjet.middleware.js";
const router = express.Router();


// router.use(arcjetProtection) // for late limiting
// router.get("/test", arcjetProtection, (req, res)=>{
//     res.status(200).json({message:"hello"})
// })

router.post("/signup",signup)




router.post("/login", login)



router.post("/Logout", logout)

router.put("/update-profile", protectRoute, updateProfile);

router.get("/check", protectRoute , (req, res)=>{
    res.status(200).json(req.user);
})





export default router