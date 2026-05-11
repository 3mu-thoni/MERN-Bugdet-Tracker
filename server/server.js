const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');
const { errorHandler, notFound } = require('./middleware/errorMiddleware')
const goalRoutes = require('./routes/goals');
 


dotenv.config();

connectDB();



const app = express();

const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,                  // max 100 requests per IP per window
  message: { message: 'Too many requests, please try again later.' }
});

app.use(limiter);

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

   // Routes
app.use('/api/auth', authRoutes); 
app.use('/api/transactions', transactionRoutes);
app.use('/api/goals', goalRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Budget Tracker API is running!' });
});
     // Error handling — must be LAST
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});