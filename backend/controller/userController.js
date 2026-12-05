
const User = require("../models/user");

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

        const data = new User({
            name,
            email,
            password,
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

        if (user.password !== password) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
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

module.exports = { registerUser , loginUser };
