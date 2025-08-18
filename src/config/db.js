import mongoose from "mongoose";

const connectDB = async() => {
    try{
        mongoose.set("strictQuery", true);
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`connected to mongodb successfully: ${conn.connection.host}`)
    }
    catch(error){
        console.log(`error in connecting with mongodb: ${error}`)
        process.exit(1)
    }
}

export default connectDB