const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Enquiry = require("./models/Enquiry");

const app = express();

app.use(cors());
app.use(express.json());

// Debug (temporary)
console.log("MONGO_URI =", process.env.MONGO_URI);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Home Route
app.get("/", (req, res) => {
  res.send("Insurance API Running");
});

// Enquiry API
app.post("/api/enquiry", async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    await enquiry.save();

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");

// const Enquiry = require("./models/Enquiry");

// const app = express();

// app.use(cors());
// app.use(express.json());

// require("dotenv").config();

// // MongoDB Connection

// mongoose.connect(process.env.MONGO_URI)
// // mongoose.connect("mongodb://127.0.0.1:27017/insuranceDB")
//   .then(() => console.log("MongoDB Connected"))
//   .catch((err) => console.log(err));

// // Home Route
// app.get("/", (req, res) => {
//   res.send("Insurance API Running");
// });


// // ===== WRITE THE POST API HERE =====

// app.post("/api/enquiry", async (req, res) => {
//   try {
//     const enquiry = new Enquiry(req.body);

//     await enquiry.save();

//     res.status(201).json({
//       success: true,
//       message: "Enquiry submitted successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// });


// // ===== app.listen SHOULD BE LAST =====

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });