
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: [3, "Name must contain atleast 3 characters"]
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: [8, "Password must contain atleast 8 characters"]
    },
    phone: {
        type: String,
        required: true,
        minlength: [10, "Phone number must contain 10 digits"],
        maxlength: [10, "Phone number must contain 10 digits"]
    },
    role: {
        type: String,
        default: "student"
    }
});

module.exports = mongoose.model("User", userSchema);
