import express from "express";
import dotenv from "dotenv";
import UserRoutes from "./routes/user.routes.js";
import connectDB from "./config/database.js";
import sessionMiddleware from "./middlewares/session.middleware.js";
import cors from "cors";


//swagger

//config the sockcet.io
import { Server } from "socket.io";
import http from 'http';
import { socketSetup } from "./utils/socketHandler.js";


import path from "path";
import { fileURLToPath } from "url";
const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

dotenv.config();
const app = express();

const server = http.createServer(app);
const io = new Server(server,{
  cors:{
    origin:"",
    methods:['GET','POST'],
    Credentials:true,
  }
});
socketSetup(io);

const PORT = process.env.PORT || 4000;


connectDB();
app.use(sessionMiddleware);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/users", UserRoutes);

app.use(express.static("view"));


app.use("/",(req,res)=>{
  res.sendFile(path.join(_dirname,"view","index.html"))
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});