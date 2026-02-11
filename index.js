import express from "express";
import dotenv from "dotenv";
import UserRoutes from "./routes/user.routes.js";
import mongooseDB from "./config/database.js";
import sessionMiddleware from "./middlewares/session.middleware.js";

//config the socketio
import { Server } from "socket.io";
import http from "http";
import { socketSetup } from "./utils/socketHandler.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
const io = new Server(server,{
  cors:{
    origin:"*",
    methods:["GET","Post"],
    credentials:true,
  }
})
socketSetup(io);


mongooseDB();
app.use(sessionMiddleware);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", UserRoutes);

app.use("/", (req, res) => {
  res.send("Hello World....");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});