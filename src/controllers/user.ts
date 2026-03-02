import User from "../models/user-model";

export const updateUserDetails = async (req: any, res: any) => {
    const userId = req.user.id;
    try {
        const existingUser = await User.findById(userId);
        if (!existingUser) {
            return res.status(404).json({ message: "User not found" });
        }
        const data = req.body;
        const updatedUser = await User.findByIdAndUpdate(userId, data, { new: true, runValidators: true });
        return res.status(200).json({ message: "User updated successfully", user: updatedUser });
    } catch (error: any) {
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({ message: 'Validation error', errors });
        } else {
            return res.status(500).json({ message: `${error}` });
        }
    }
}

export const deleteUserAccount = async (req: any, res: any) => {
    const userId = req.user.id;
    try {
        const existingUser = await User.findById(userId);
        if (!existingUser) {
            return res.status(404).json({ message: "User not found" });
        }
        await User.findByIdAndDelete(userId);
        return res.status(200).json({ message: "User account deleted successfully" });
    } catch (error: any) {
        return res.status(500).json({ message: `${error}` });
    }
}