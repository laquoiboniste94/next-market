import mongoose from "mongoose";

const connectDB = async() => {
    try {
        await mongoose.connect(`mongodb+srv://laquoiboniste94:tottori94@cluster0.09yikgq.mongodb.net/nextAppDataBase?appName=Cluster0`);

    }catch (error) {
        console.log("Failure: Unconnected to MongoDB");
        throw new Error();
    }
     console.log("Success: Connected to MongoDB");
}

export default connectDB;