const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { getProfile } = require("../controllers/profileController");

router.get("/", verifyToken, authorizeRoles("Admin", "Teacher", "Student"), getProfile);

module.exports = router;