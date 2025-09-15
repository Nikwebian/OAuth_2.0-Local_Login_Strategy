import bcrypt from 'bcryptjs'; 
import User from '../models/userModel.js'; 

export const registerUser  = async (req,res)=>{
     try{
        const {name,email,password} = req.body; 
        //just Check is User Already existing.
        const user = await User.findOne({email}); 
        if(user)
        {
             return res.status(409).json({message:"User ALready Exist [Conflict]"}); 
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new User({
            name, 
            email,
            password:hashedPassword
        }); 
        await newUser.save(); 
        res.status(201).json({message:"User Registered Successfully"}); 
     }
     catch(err)
     { 
         res.status(500).json({message:"Internal Server Error", error:err.message}); 
     }
}; 

//Login Handle [Handled by passport.authenticate  in routes]
export const loginUser  = async (req,res)=>{
    res.json({message:"Login Successful",user:req.user}); 
}; 

export const logoutUser = (req,res)=>{
    req.logout(err=>{
        if(err) return res.status(500).json({message:"Logout Failed"}); 
        res.json({message:"Logout Successful"}); 
    })
}

//Protected Routes → Accessible only if req.isAuthenticated().


https://github.com/Nikwebian/OAuth_2.0-Local_Login_Strategy.git
