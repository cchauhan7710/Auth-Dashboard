import mongoose from "mongoose";

async function connectingDB(res) {
  try {
    const connectDB = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB database is connected SuccessFully !");
  } catch (error) {
    console.log(
      error.message,
      "Error while connecting to the mongoDb database",
    );
  }
}

export default connectingDB;
