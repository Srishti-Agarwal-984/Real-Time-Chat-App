
import express from "express"
import dotenv from "dotenv"
import path from "path";
dotenv.config();
import authRoutes from "./routes/auth.js"
import messageRoutes from "./routes/message.js"
import { ENV } from "./lib/env.js";
import cookieParser from "cookie-parser"
import cors from "cors";
import {app, server} from "./lib/socket.js";


import { connectDB } from "./lib/db.js";
const PORT = ENV.PORT || 3000;



const __dirname = path.resolve();

app.use(express.json());// so that
app.use(cookieParser())
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);





// makee ready for deploy 
if(ENV.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
    
    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend","dist","index.html"));
    });
}





server.listen(PORT,()=>{
    console.log("server connected on 3000")
    connectDB()
})