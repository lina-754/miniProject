const {usersData} = require('../models/UserSchema');
const {SessionData} = require('../models/SessionSchema');
const bcrypt = require('bcrypt');

const register = async(req ,res)=>{
    try{
    const {username, password, email, firstName, lastName, role} = req.body;
    if(!username || !password || !email){
        return res.status(400).json({message:"Username already exists"});
    }
    const checkUser = await usersData.findOne({username});
    if(checkUser){
        return res.status(400).json({message:"Username already exists"});
    }
    const hashpassword = await bcrypt.hash(password,10);
    const newUser = await new usersData({
        username,
        password: hashpassword, 
        email, 
        firstName, 
        lastName
    })
    await newUser.save();
    return res.json({ok: true})
    }catch (error){
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}
module.exports = {register};