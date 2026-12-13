import mongoose from "mongoose";
const connectDb=async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database Connection SuccessFully");
  }catch(error){
    console.error(error);
    console.log("Database Connection Error");
  }
}
export default connectDb;