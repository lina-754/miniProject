const { SessionData } = require('./models/SessionSchema');
const { usersData } = require('./models/UserSchema');

const checktoken = async (req ,res) => {
    try {
    const token = req.headers['token'];
    if (!token) {
    return res.status(200).json({ message: "Not authenticated" });
    }

    const session = await SessionData.findOne({ token });
    if (!session) {
    return res.status(200).json({ message: "Not authenticated" });
    }

const user = await usersData.findOne({ username: session.username });
    if (!user) {
    return res.status(200).json({ message: "Not authenticated" });
    }
    }catch(error){
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }}

module.exports = {checktoken};