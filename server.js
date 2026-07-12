require('dotenv').config();
const express   = require('express');
const cors      = require('cors');
const connectDB = require('./config/db');
const helmet = require('helmet');


connectDB();

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(helmet());

// Routes
app.use('/api/auth',      require('./routes/auth'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/reminders', require('./routes/reminders'));
app.use('/api/upload', require('./routes/upload'));

// Health check
app.get('/', (req, res) => res.send('MediVault API is running'));

const { authLimiter, apiLimiter } = require('./middleware/rateLimiter');

app.use('/api/', apiLimiter);                    // all routes
app.use('/api/auth/login',  authLimiter);        // extra strict on login
app.use('/api/auth/signup', authLimiter);        // extra strict on signup

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));