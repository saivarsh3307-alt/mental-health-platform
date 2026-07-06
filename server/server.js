// ============================================================
// server.js — Main Entry Point
// ============================================================
const express  = require('express');
const dotenv   = require('dotenv');
const cors     = require('cors');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(cors());                    // Allow cross-origin requests from React
app.use(express.json());            // Parse incoming JSON bodies
app.use(express.urlencoded({ extended: true }));

// ── Routes ──────────────────────────────────────────────────
app.use('/api/auth',       require('./routes/authRoutes'));
app.use('/api/mood',       require('./routes/moodRoutes'));
app.use('/api/community',  require('./routes/communityRoutes'));
app.use('/api/resources',  require('./routes/resourceRoutes'));
app.use('/api/counselors', require('./routes/counselorRoutes'));

// ── Health check ────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: '🧠 Mental Health API is running!' });
});

// ── Global error handler ────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// ── Start Server ────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
