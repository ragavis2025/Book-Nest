const express = require("express");
const router = express.Router();

const {getUsers , getUserById} = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizedrole = require("../middleware/roleMiddleware");

router.get("/getUsers", 
    authMiddleware,
    authorizedrole("librarian"),
    getUsers);

router.get("/getuserbyid",
    authMiddleware,
    getUserById
)
module.exports = router;
