import { config } from 'dotenv';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import express from 'express';

config();


const app=express();

app.get('/',(req,res)=>{
    res.send("the Server health is good buddy")
})

app.use(passport.initialize());

passport.use(new GoogleStrategy({
    clientID:process.env.GOOGLE_CLIENT_ID,
    clientSecret:process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:3000/auth/google/callback"
},
(_,__,profile,done)=>{
    return done(null,profile);
}
))

app.get(
    "/auth/google",
    passport.authenticate("google", {
        scope: ["profile", "email"]
    })
);

app.get('/auth/google/callback',
    passport.authenticate('google',
        {
            session:false,
            failureRedirect:'/'
        }
    ),
    (req,res)=>{
        console.log(req.user)
        res.send("google authentication Sucessfull")
    }
)

app.listen(3000,()=>{
    console.log('server is Running on port 3000')
})