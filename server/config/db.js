import mongoose from "mongoose"
// function to connect to the mongodb database
const connectDb = async () => {
    // mongoose.connection.on('connected', ...) Logs success message
    mongoose.connection.on('connected', () => console.log('Database connected'));
    await mongoose.connect(process.env.MONGODB_URL);
} 
export default connectDb
