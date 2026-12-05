const express = require("express");
const router = express.Router();

const { registerUser, loginUser ,getUsers} = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizedrole = require("../middleware/roleMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getUsers", 
    authMiddleware,
    authorizedrole("librarian"),
    getUsers);

module.exports = router;
