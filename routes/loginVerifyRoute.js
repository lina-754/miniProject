const {usersData} = require('../models/UserSchema');
const {SessionData} = require('../models/SessionSchema');
const crypto = require('crypto');

const loginVerify = async(req ,res)=>{
    try{
        const {username, otpCode} = req.body;
    if(!username || !otpCode){
        return res.status(400).json({message:"Missing username or OTP code"});
    }
    const getUser = await usersData.findOne({ username });
    if (!getUser) {
        return res.status(400).json({ error: "Username not found" });
    }
    if(!getUser.otp || !getUser.otpExpiry){
        return res.status(401).json({error:"No active OTP"});
    }

    if (Date.now() > getUser.otpExpiry) {
        return res.status(401).json({ error: "Invalid or expired OTP" });
    }
    if(getUser.otp !== otpCode){
        return res.status(401).json({ error: "Invalid or expired OTP" });
    }
    getUser.otp = null;
    getUser.otpExpiry = null;
    await getUser.save();

    const addSession = new SessionData({
            username:getUser.username,
            role:getUser.role,
            token:crypto.randomUUID()
        });
        await addSession.save();

        return res.json({
        message: "Login successful",
        user: {
        username: getUser.username,
        email: getUser.email,
        firstName: getUser.firstName,
        lastName: getUser.lastName,
        role: getUser.role
        },
        session: {
        username: getUser.username,
        token,
        role: getUser.role
        }})
    }catch(error){
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

module.exports = {loginVerify};



