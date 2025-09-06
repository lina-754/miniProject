const { usersData } = require('../models/UserSchema');
const crypto = require('crypto');

const forgotPassword = async (req, res) => {
    try {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ error: "Email required" });
    }
    const getUser = await usersData.findOne({ email });
    if (!getUser) {
        return res.status(400).json({ error: "User not found" });
    }
    const resetToken = crypto.randomUUID();
    const expiry = Date.now() + 60 * 60 * 1000;
    getUser.passwordResetToken = resetToken;
    getUser.passwordResetTokenExpiry = expiry;
    await getUser.save();

    return res.json({
        message: "Password reset token sent successfully",
        user: {
        username: getUser.username,
        email: getUser.email,
        firstName: getUser.firstName,
        lastName: getUser.lastName,
        role: getUser.role
        }
    });

    } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
    }
};

module.exports = { forgotPassword };
