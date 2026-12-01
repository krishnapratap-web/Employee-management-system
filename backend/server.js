const employeeRoutes = require("./routes/employeeRoutes");
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


app.use(cors());
app.use(express.json());
app.use("/api/employees", employeeRoutes);


mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Database Connected");
    app.listen(5000,()=>{
        console.log("Server is running")
    })
}).catch((err)=>{
    console.log("Mongodb connection failed")
})

app.get("/",(req,res)=>{
    res.send("server is running")
})