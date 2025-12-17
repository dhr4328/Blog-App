import mongoose from 'mongoose';

const connectDB = async() => {
    try{
        await mongoose.connect('mongodb://localhost:27017/blogapp');
        console.log("connect to mongoose");
    }catch{
        console.log("Error in connecting Mongoose");
    }
}

export default connectDB;
