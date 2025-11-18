import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
    if (!MONGO_URI) {
        console.error('MONGO_URI is not defined in env file');
        process.exit(1);
    }

    try {
        const conn = await mongoose.connect(MONGO_URI);
        console.log('DB connected');
    } catch (e) {
        console.error(`Error connecting to MONGO DB : ${e.message}`);
        process.exit(1);
    }
};

export default connectDB;