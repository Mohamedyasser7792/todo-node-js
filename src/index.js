require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const todosRoutes = require("./routes/todos.js");
const port = process.env.PORT;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Mongo DB Connected");
  } catch (error) {
    console.log(error);
  }
};

connectDB();

app.use(express.json());

const cors = require("cors");
app.use(cors());

app.use("/api", todosRoutes);

// //logger
// app.use((req, res, next) => {
//     console.log(req.method, req.url);
//     next();
//   });

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
