const {usersData} = require('../models/UserSchema');
const {SessionData} = require('../models/SessionSchema');
const bcrypt = require('bcrypt');

const loginStart =async(req ,res)=>{
    try{
        const {username, password} = req.body;
        if(!username || !password){
        return res.status(400).json({message:"Missing username or password"});
        }

        const getUser = await usersData.findOne({username});
        if(!getUser){
            return res.status(400).json({message:"Username not found"})
        }

        const checkPassword = await bcrypt.compare(password,getUser.password);
        if(!checkPassword){
            return res.status(400).json({message:"Wrong password"})
        }

        const alreadyHaveToken = await SessionData.findOne({
            username:getUser.username
        })

        if(alreadyHaveToken&&alreadyHaveToken.createdAt.getTime()+(30*1000)>Date.now()){
            return res.json({message: "User already logged in"})
        }

        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        getUser.otp =otpCode;
        getUser.otpExpiry =Date.now() + 5*60*1000;
        await getUser.save();
        return res.json({
        message: "OTP sent successfully"})

    }catch(error){
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}
module.exports = {loginStart};
