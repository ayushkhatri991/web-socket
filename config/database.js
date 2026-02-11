import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const Url = process.env.MONGO_URL

const connectionDB =() =>{
    mongoose.connect(Url)
    .then(() => console.log("Database Connected Successfully..."))
    .catch((err) => console.log(err ||  "Something went Wrong"))
}

export default connectionDB