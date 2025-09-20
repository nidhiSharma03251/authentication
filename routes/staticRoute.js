import { Router } from "express";
const router = Router();

router.get("/signup", (req,res) =>{
    return res.render("signup");
})

export default router;