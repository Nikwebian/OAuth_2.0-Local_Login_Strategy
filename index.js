import express from 'express'; 
import dotenv from 'dotenv'; 
dotenv.config(); 
import session from 'express-session'; 
import passport from 'passport'; 

import connectDB from './DB/db.js'; 
import  passportConfig from './config/passport.js'; 
import  authRoutes from './Router/router.js'; 
connectDB(); 

const app = express(); 
app.use(express.json()); 

app.use(session({
    secret:"mySecret", 
    resave:false,
    saveUninitialized:false,
})); 


app.use(passport.initialize()); 
app.use(passport.session()); 

passportConfig(passport); 

app.use('/auth',authRoutes); 


app.get("/", (req, res) => {
  res.send("Welcome to Local Auth System 🚀");
});

app.listen(process.env.PORT,()=>{console.log(`Server Is Running on Port ${process.env.PORT}`)});