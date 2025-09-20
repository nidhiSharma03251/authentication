import { Router } from 'express';

const router = Router();

import {handleUsignup} from '../controllers/user.js';

router.post('/', handleUsignup)


//module.exports = router;
export default router;