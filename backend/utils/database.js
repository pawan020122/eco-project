import mongoose from "mongoose";

const database = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database Connected Successfully")
    } catch (error) {
        console.error("Database connection failed:", error);
        throw error;
    }
}

export default database;