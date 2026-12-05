const User = require("../models/user");

const getUsers = async (req, res) => {
    try {
        const users = await User.find({ role: "student" }).select("-password");

        res.status(200).json({
            success: true,
            message: "Student details fetched successfully",
            data: users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            data: error.message
        });
    }
};
const getUserById = async (req, res) => {
    try {
        const userdata = await User.findById(req.user.id).select("-password");

        res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            data: userdata
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getUsers, getUserById };
