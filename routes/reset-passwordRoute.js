    const { usersData } = require('../models/UserSchema');
    const bcrypt = require('bcrypt');

    const resetPassword = async (req, res) => {
    try {
        const { passwordResetToken } = req.query;
        const { newPassword, confirmPassword } = req.body;
        if (!passwordResetToken) {
        return res.status(400).json({ error: "Password reset token required" });
        }
        const getUser = await usersData.findOne({ passwordResetToken });
        if (!getUser) {
        return res.status(400).json({ error: "User not found" });
        }
        if (!getUser.passwordResetExpires || getUser.passwordResetExpires < Date.now()) {
        return res.status(400).json({ error: "Password reset token expired" });
        }
        if (newPassword !== confirmPassword) {
        return res.status(400).json({ error: "Passwords do not match" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        getUser.password = hashedPassword;
        getUser.passwordResetToken = null;
        getUser.passwordResetExpires = null;
        const updatedUser = await getUser.save();

        return res.json({
        ok: true,
        updatedUser: {
            username: updatedUser.username,
            email: updatedUser.email,
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName,
            role: updatedUser.role
        }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    module.exports = {resetPassword};
