const express = require("express");
const dotenv = require("dotenv").config();
const dbConnect = require("./config/dbConnect");
const dns = require('dns');
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

dns.setServers(["1.1.1.1", "8.8.8.8"])

dbConnect();

const app = express();

//Middleware
app.use(express.json());

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes );

//Start the server
const PORT = process.env.PORT || 7002;
app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});