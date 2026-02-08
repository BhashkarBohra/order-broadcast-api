import express from "express";
import 'dotenv/config'
import connectDB from "./config/db.js";
import broadcastRoute from "./routes/broadcastRoute.js";

const app = express();

app.use(express.json());

// DB connection
connectDB();

// api endpoints
app.use("/api", broadcastRoute);

app.get("/", (req, res)=>{
    res.send("Order Broadcast API Running");
});

app.listen(process.env.PORT, ()=>{
    console.log(`Server running on port ${process.env.PORT}`);
});