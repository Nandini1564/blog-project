const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ THIS IS THE FIX (IMPORTANT)
app.use(express.static("public"));

app.use("/api/blogs", blogRoutes);

// MongoDB connection
mongoose.connect(
  "mongodb+srv://nandinichikati8_db_user:rHShjeLjKTLeHz0l@cluster0.k5dz7yl.mongodb.net/blogDB?retryWrites=true&w=majority"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// optional test route
app.get("/", (req, res) => {
  res.send("Server Running Successfully");
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
fetch("http://localhost:5000/api/blogs").then(r=>r.json()).then(console.log)