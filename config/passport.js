import {Strategy as LocalStrategy} from 'passport-local'; 
import passport from 'passport'; 
import User from '../models/userModel.js'; 
import bcrypt from 'bcryptjs'; 

export default function(passport){ 
    passport.use(
        new LocalStrategy(
            {usernameField:"email"},
        async (email,password,done)=>{ 
            try{
            const user = await User.findOne({email}); 
            //Check User Exists or not. 
            if(!user)
            { 
                 return done(null,false,{message:"User Not Found"}); 
            }
            //Compare Password
            const isMatch =  bcrypt.compare(password,user.password); 
            if(!isMatch)
            { 
                 return done(null,false,{message:"Invalid Credentials"}); 
            }
            return done(null,user); // Jese he ye line chali to Serialize User Call hoga or Session Create ho jayega or cookie me store kar dega id ko. 
            }
            catch(err)
            { 
                return done(err,null); 
            }
         }
        )
    )
}; 

//Serialize User 
passport.serializeUser((user,done)=>{
    done(null,user.id); 
});

//Deserialize User 
passport.deserializeUser(async (id,done)=>{ 
try{
    const user = await User.findOne({id}); 
    done(null,user);
}
catch(err)
{ 
    done(err,null); 
}
});