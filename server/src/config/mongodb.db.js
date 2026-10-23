import mongoose from "mongoose"
import dotenv_config from './dotenv.config.js'

const connectDB = async () => {
    try {
        await mongoose.connect(dotenv_config.MONGO_URI);
        console.log("Database connected");
    } catch (error) {
        console.log("error inside connectDb", error);
    }
}

export default connectDB;