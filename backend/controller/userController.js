const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        const existinguser = await User.findOne({ email });

        console.log(existinguser);

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exists!"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const data = new User({
            name,
            email,
            password : hashedPassword,
            phone
        });

        await data.save();

        console.log(data);

        res.status(200).json({
            success: true,
            message: "Registration successful!!",
            data: data
        });

    } catch (error) {
        if(error.message === "ValidationError"){
            res.status(409).json({
                success:false,
                message : "validation error",
                data:error.message
            })
        }
        if(error.code===110000){
            res.status(409).json({
                success:false,
                message:"email already exists"
            })
        }

        res.status(500).json({
            success: false,
            message: "Internal server error",
            data: error.message
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Email does not exist"
            });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }
        const token = jwt.sign({
            id:user._id,
            role:user.role
        },process.env.JWT_SECRET,{
            expiresIn:'1d'
        });
        console.log(token);
        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            data: error.message
        });
    }
};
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
module.exports = { registerUser , loginUser , getUsers};
