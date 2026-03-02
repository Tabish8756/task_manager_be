import mongoose from 'mongoose';

const connectDB = async () => {
    const DATABASE_URL = process.env.DATABASE_URL as string;   
    try {
        await mongoose.connect(DATABASE_URL, {
        });
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

export default connectDB;