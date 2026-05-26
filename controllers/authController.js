const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const cookieOptions = {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge:
        7 *
        24 *
        60 *
        60 *
        1000,
};

// ================= REGISTER =================

exports.registerUser = async (req, res) => {
    try {

        const {
            name,
            email,
            password,
            role,
        } = req.body;

        // Check Existing User
        const existingUser = await User.findOne({
            email,
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists',
            });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        // Create User
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
        });

        // Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            {
                expiresIn: '7d',
            }
        );

        res
            .cookie(
                'token',
                token,
                cookieOptions
            )
            .status(201)
            .json({
                success: true,

                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ================= LOGIN =================

exports.loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        // Find User
        const user = await User.findOne({
            email,
        }).select("+password");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Credentials',
            });
        }

        // Compare Password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Credentials',
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            {
                expiresIn: '7d',
            }
        );

        res
            .cookie(
                'token',
                token,
                cookieOptions
            )
            .status(200)
            .json({
                success: true,
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};