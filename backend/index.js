import express from "express"
import dotenv from "dotenv"
dotenv.config()
import connectDb from "./config/db.js"
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth.routes.js"
import emailRouter from "./routes/email.routes.js"
import cors from "cors"
import userRouter from "./routes/user.routes.js"

import itemRouter from "./routes/item.routes.js"
import shopRouter from "./routes/shop.routes.js"
import orderRouter from "./routes/order.routes.js"
import http from "http"
import { Server } from "socket.io"
import { socketHandler } from "./socketHandler.js"
import { initializeGmailAuth } from "./utils/gmail.js";

const app=express()
const server=http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "https://mealora-food-delivery.onrender.com",
    ],
    credentials: true,
    methods: ["GET", "POST"],
  },
});
app.set("io",io)



const port=process.env.PORT || 5000
const allowedOrigins = [
  "http://localhost:5173",
  "https://mealora-food-delivery.onrender.com",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)
app.use("/api/email", emailRouter)
app.use("/api/user",userRouter)
app.use("/api/shop",shopRouter)
app.use("/api/item",itemRouter)
app.use("/api/order",orderRouter)

socketHandler(io)

const startServer = async () => {
    try {
        await connectDb();

        await initializeGmailAuth();

        server.listen(port, () => {
            console.log(`server started at ${port}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

