// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();
// const app = express();
// // Middleware
// app.use(cors());
// app.use(express.json());
// // MongoDB Connection
// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB CONNECTED SUCCESSFULLY");
//   } catch (error) {
//     console.error("MongoDB CONNECTION ERROR:", error.message);
//     process.exit(1);
//   }
// };
// // Home Route
// app.get("/", (req, res) => {
//   res.status(200).send("Backend CONNECTED SUCCESSFULLY");
// });
// // Health Check Route
// app.get("/api/health", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Server is running successfully",
//   });
// });
// // Start Server
// const PORT = process.env.PORT || 5000;
// const startServer = async () => {
//   await connectDB();
//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });
// };
// startServer(); 


const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const app = express();
app.use(cors());
app.use(express.json());

// Student Routes
app.use("/api/students", require("./router/StudentRouter"));

// Home Route
app.get("/", (req, res) => {
    res.send("Student CRUD Backend Running");
});

// Start Server after DB connection
const startServer = async () => {
    await connectDB();

    app.listen(process.env.PORT || 5000, () => {
        console.log("Server running on port 5000");
    });
};

startServer();