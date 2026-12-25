const User = require("../models/userSchema");
const Student = require("../models/studentSchema");
const Teacher = require("../models/teacherSchema");

const getProfile = async (req, res, next) => {
    try {
        // Find logged-in user
        const user = await User.findById(req.user.userId)
            .select("-password");

        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            return next(error);
        }

        let profile = {};

        // Student Profile
        if (user.role === "Student") {
            const student = await Student.findOne({
                email: user.email,
            }).select("-aadhaarNumber");

            profile = {
                role: "Student",
                profileType: student ? "Student" : "Basic Account",
                details: student ? student.toObject() : {},
            };
        }

        // Teacher Profile
        else if (user.role === "Teacher") {
            const teacher = await Teacher.findOne({
                email: user.email,
            }).select("-aadhaarNumber");

            profile = {
                role: "Teacher",
                profileType: teacher ? "Teaching Staff" : "Basic Account",
                details: teacher ? teacher.toObject() : {},
            };
        }

        // Admin Profile
        else if (user.role === "Admin") {
            const teacher = await Teacher.findOne({
                email: user.email,
            }).select("-aadhaarNumber");

            profile = {
                role: "Admin",
                profileType: teacher
                    ? "Teaching Staff"
                    : "Administrative Only",
                details: teacher ? teacher.toObject() : {},
            };
        }

        // Common Profile Response
        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",

            profile: {
                ...profile,
                email: user.email,
                accountCreatedAt: user.createdAt,
            },
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { getProfile };
