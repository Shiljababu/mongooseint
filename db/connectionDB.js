import mongoose from "mongoose";

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/users")
        console.log("MongoDb connection successfull...");


    } catch (err) {
        console.log("MongoDb connecton failed!", err.message);

    }
}

export default connectDb