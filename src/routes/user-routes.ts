import Router from 'express';
import User from '../models/user-model'
import { generateAccessToken, generateRefreshToken } from '../utils/jwt';
import { authMiddleware } from '../middleware/authorization';
import { deleteUserAccount, updateUserDetails } from '../controllers/user';

const router = Router();

router.post('/login', async (req, res) => {
    try {
        const { mobileNumber, password } = req.body;
        const user = await User.findOne({ mobileNumber });
        if (user == null) {
            return res.status(404).json({ message: 'User not found' });
        }
        else {
            if (user?.password === password) {
                const payload = { id: user._id, mobileNumber: user.mobileNumber };
                const accessToken = generateAccessToken(payload);
                const refreshToken = generateRefreshToken(payload);
                return res.status(200).json({ message: 'Login successful', accessToken, refreshToken, user:{
                    id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    mobileNumber: user.mobileNumber
                } });
            } else {
                return res.status(401).json({ message: 'Invalid password' });
            }
        }
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' })
    }
})

router.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, mobileNumber, password } = req.body;
        const existingUser = await User.findOne({ mobileNumber });
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists' })
        } else {
            const newUser = new User({ firstName, lastName, mobileNumber, password });
            await newUser.save();
            return res.status(201).json({
                message: 'User registered successfully',
                user: {
                    id: newUser._id,
                    firstName: newUser.firstName,
                    lastName: newUser.lastName,
                    mobileNumber: newUser.mobileNumber
                }
            });
        }
    } catch (error: any) {
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({ message: 'Validation error', errors });
        }
        else {
            res.status(500).json({ message: `${error}` });
        }
    }
})

router.patch('/update-profile', authMiddleware, updateUserDetails )
router.delete('/remove-account', authMiddleware, deleteUserAccount)

export default router;