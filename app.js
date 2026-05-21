const express = require('express');
const dotenv = require('dotenv');

const connectDB = require('./config/database');

const authorRoutes = require("./routes/authorRoutes");
const studentRoutes = require("./routes/studentRoutes");
const attendantRoutes = require("./routes/attendantRoutes");
const bookRoutes = require("./routes/bookRoutes");


dotenv.config(); // Load environment variables from .env file

connectDB(); // Connect to the database

const app = express();

app.use(express.json());

app.use("/authors", authorRoutes);
app.use("/students", studentRoutes);
app.use("/attendants", attendantRoutes);
app.use("/books", bookRoutes);

app.get("/", (req, res) =>{
    res.send("Welcome to the Library Management System API!");
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
})