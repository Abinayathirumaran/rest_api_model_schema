const express = require("express");
const app = express();
require("dotenv").config();
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const learnerRouter = require("./routes/learner.route");
const dbConnection = require("./config/dbConnection.config");


app.use(express.json());
app.use("/learner", learnerRouter)

dbConnection();
app.listen(process.env.port, () => {
    console.log(`Server is running successfully on ${process.env.port}`)
});