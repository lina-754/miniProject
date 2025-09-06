    const bcrypt = require("bcrypt");
    const { UserData } = require("../models/UserSchema");
    const { checktoken } = require("../fCheckToken");

    // GET profile
    const getProfile = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ error: "Not authenticated message" });

        const profileUser = await UserData.findOne({ username: user.username }).select("-password");
        if (!profileUser) return res.status(200).json({ error: "User not found" });
        res.json(profileUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // POST /profile/change-password
    const changePassword = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ error: "Not authenticated message" });

        const { oldPassword, newPassword, confirmPassword } = req.body;
        if (!oldPassword || !newPassword || !confirmPassword) {
        return res.status(200).json({ error: "Missing required fields" });
        }

        const dbUser = await UserData.findOne({ username: user.username });
        if (!dbUser) return res.status(200).json({ error: "User not found" });

        const validPass = await bcrypt.compare(oldPassword, dbUser.password);
        if (!validPass) return res.status(200).json({ error: "Old password is incorrect" });

        if (newPassword !== confirmPassword) {
        return res.status(200).json({ error: "Passwords do not match" });
        }

        const hashed = await bcrypt.hash(newPassword, 10);
        dbUser.password = hashed;
        await dbUser.save();

        res.json({ message: "Updated successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // POST /profile/change-first-last-name
    const changeFirstLastName = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ error: "Not authenticated message" });

        const { firstName, lastName } = req.body;
        const dbUser = await UserData.findOne({ username: user.username });
        if (!dbUser) return res.status(200).json({ error: "User not found" });

        if (firstName) dbUser.firstName = firstName;
        if (lastName) dbUser.lastName = lastName;

        await dbUser.save();

        res.json({ message: "Updated successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    // POST /profile/enable-otp
    const enableOtp = async (req, res) => {
    try {
        const user = await checktoken(req, res);
        if (!user) return res.status(200).json({ error: "Not authenticated message" });

        const { enableOtp } = req.body;
        if (enableOtp === undefined) {
        return res.status(200).json({ error: "Enable OTP is required" });
        }

        const dbUser = await UserData.findOne({ username: user.username });
        if (!dbUser) return res.status(200).json({ error: "User not found" });

        dbUser.enableOtp = enableOtp;
        await dbUser.save();

        res.json({ message: "Updated successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
    };

    module.exports = {
    getProfile,
    changePassword,
    changeFirstLastName,
    enableOtp,
    };
