    const { SessionData } = require('../models/SessionSchema');

    const logout = async (req, res) => {
    try {
        const token = req.headers['authorization'];
        if (!token) {
        return res.status(200).json({ message: "Not authenticated" });
        }

        const deletedSession = await SessionData.findOneAndDelete({ token });
        if (!deletedSession) {
        return res.status(404).json({ message: "Can't logout" });
        }

        return res.json({ message: "Logged out successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    module.exports = {logout};
