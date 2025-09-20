const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv =require('dotenv');
const rateLimit = require('express-rate-limit');

// Load env vars
dotenv.config();

// Route files
const authRoutes = require('./routes/auth');
const aiRoutes = require('./routes/ai');

const app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error(err));

// Middlewares
app.use(cors()); // Enable CORS
app.use(express.json()); // Body parser

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter); // Apply rate limiting to all API routes

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
