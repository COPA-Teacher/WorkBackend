const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");


dotenv.config({ path: path.resolve(__dirname, ".env") });


const User = require("./model/User");

const app = express();


app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));


app.get("/", (req, res) => {
  res.send("Login Assignment API");
});

// Login route

app.get("/api/login", (req,res) => {
  res.send("GET : Login API");
});


app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);

    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required!!!",
      });
    }

    
    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});


// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
