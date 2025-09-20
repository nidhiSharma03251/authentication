import { Router } from 'express';
import { handleUsignup } from "../controllers/user.js";

const router = Router();

router.post('/', handleUsignup);


//module.exports = router;
export default router;