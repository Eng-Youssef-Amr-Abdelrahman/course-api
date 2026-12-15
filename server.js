const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = 5000;
const uri = "mongodb+srv://engyoussefamr2005_db_user:9AjjFycs0v1q85uC@cluster0.sawtlcp.mongodb.net/course-api";

app.use(express.json());

app.use("/courses", courseRouter);

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
