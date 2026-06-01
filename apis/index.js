const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const sequelize = require("./config/db"); // Sequelize DB connection
const productRoutes = require("./routes/product");
const brandRoutes = require("./routes/brand");
const sliderRoutes = require("./routes/slider");
const authRoutes = require('./routes/authRoutes');
const settingRoutes = require("./routes/settingRoutes");
const catRoutes = require("./routes/categoryRoutes");
const db = require('./models');
const cookieParser = require("cookie-parser");



db.sequelize.authenticate()
  .then(() => {
    console.log("✅ DB connected.");
    return db.sequelize.sync(); // Create tables
  })
  .catch((err) => {
    console.error("❌ DB error:", err);
  });


// Load .env
dotenv.config();

// Initialize app
const app = express();
app.use(cookieParser());
// Middleware



const allowedOrigins = [
  'http://localhost:5173',  // admin
  'http://localhost:2000',
  'http://localhost:3000',  // frontend
];

app.use(cors({
  origin: function (origin, callback) {
    // allow requests like Postman / direct browser
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    } else {
      return callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/uploads/brands", express.static(path.join(__dirname, "uploads/brands"))); 
app.use("/uploads/sitesetting", express.static("uploads/sitesetting"));// Serve images

// Routes
app.use('/api', authRoutes);
app.use('/api/categories',catRoutes);
app.use('/api/brands', brandRoutes);
app.use("/api/products", productRoutes);
app.use("/api/sliders", sliderRoutes);
app.use("/api/settings", settingRoutes);



// DB Test + Sync
sequelize.authenticate()
  .then(() => {
    console.log("✅ MySQL connected.");
    return sequelize.sync(); // Sync models
  })
  .then(() => {
    console.log("✅ DB synced.");
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
  });

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
