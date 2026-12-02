const Teacher = require("../models/teacherSchema");
const User = require("../models/userSchema");

// Get
const getTeachers = async (req, res, next) => {
    try {
        const teachers = await Teacher.find();

        res.status(200).json(teachers);
    }
    catch (err) {
        next(err);
    }
};

// Get by Id
const getTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.findById(req.params.id);

        if (!teacher) {
            const error = new Error("Teacher not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json(teacher);
    }
    catch (err) {
        next(err);
    }
};

// Create
// Create Teacher + Automatically Create User Account
const addTeacher = async (req, res, next) => {
    try {
        const email = req.body.email?.trim().toLowerCase();

        if (!email) {
            const error = new Error("Teacher email is required");
            error.statusCode = 400;
            return next(error);
        }

        // Check if a login account already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            const error = new Error(
                "A user account with this email already exists"
            );
            error.statusCode = 409;
            return next(error);
        }

        // Check if a teacher record already exists
        const existingTeacher = await Teacher.findOne({ email });

        if (existingTeacher) {
            const error = new Error(
                "A teacher with this email already exists"
            );
            error.statusCode = 409;
            return next(error);
        }

        // Create Teacher Record
        const teacher = await Teacher.create({
            ...req.body,
            email
        });

        try {
            // Automatically Create Teacher Login Account
            const user = await User.create({
                email,
                password: "123456",
                role: "Teacher"
            });

            res.status(201).json({
                message: "Teacher and login account created successfully",
                teacher,
                user: {
                    id: user._id,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            // Rollback Teacher Record if User Creation Fails
            await Teacher.findByIdAndDelete(teacher._id);
            throw error;
        }

    } catch (err) {
        next(err);
    }
};

// Update
const updateTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!teacher) {
            const error = new Error("Teacher not found");
            error.statusCode = 404;
            return next(error);
        }

        res.status(200).json({
            message: "Teacher Updated Successfully",
            teacher
        });
    }
    catch (err) {
        next(err);
    }
};

// Delete
const deleteTeacher = async (req, res, next) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(req.params.id);

        if (!teacher) {
            const error = new Error("Teacher not found");
            error.statusCode = 404;
            return next(error);
        }

        await User.deleteOne({
            email: teacher.email,
            role: "Teacher"
        });

        res.status(200).json({
            message: "Teacher Deleted Successfully"
        });

    } catch (err) {
        next(err);
    }
};

// Delete Multiple Teachers
const deleteTeachers = async (req, res, next) => {
    try {
        const { teacherIds } = req.body;

        if (!Array.isArray(teacherIds) || teacherIds.length === 0) {
            const error = new Error("Please provide an array of teacher IDs");
            error.statusCode = 400;
            return next(error);
        }

        // Find teachers before deleting
        const teachers = await Teacher.find({
            _id: { $in: teacherIds }
        });

        const emails = teachers.map(teacher => teacher.email);

        // Delete teacher records
        const result = await Teacher.deleteMany({
            _id: { $in: teacherIds }
        });

        // Delete their login accounts
        await User.deleteMany({
            email: { $in: emails },
            role: "Teacher"
        });

        res.status(200).json({
            message: "Teachers Deleted Successfully",
            deletedCount: result.deletedCount
        });

    } catch (err) {
        next(err);
    }
};

module.exports = {
    getTeachers,
    getTeacher,
    addTeacher,
    updateTeacher,
    deleteTeacher,
    deleteTeachers
};