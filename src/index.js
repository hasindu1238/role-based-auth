const express = require("express");
const dotenv = require("dotenv").config();
const dbConnect = require("./config/dbConnect");
const dns = require('dns');

dns.setServers(["1.1.1.1", "8.8.8.8"])

dbConnect();

const app = express();

//Middleware
app.use(express.json());

//Routes

//Start the server
const PORT = process.env.PORT || 7002;
app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});