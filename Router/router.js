import express from 'express'; 
import passport from 'passport'; 
import { registerUser,loginUser,logoutUser } from '../controller/authController.js';

const router  = express.Router(); 

router.post('/register',registerUser); 
router.post('/login',passport.authenticate("local"),loginUser); 
router.get('/logout',logoutUser); 

export default router; 
