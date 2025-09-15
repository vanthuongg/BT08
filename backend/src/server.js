require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const configViewEngine = require('./config/viewEngine');
const connectDB = require('./config/configdb').default || require('./config/configdb');
const apiRoutes = require('./routes/app');

const app = express();
const PORT = process.env.PORT || 8080;

// Kết nối MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cấu hình view engine
configViewEngine(app);

// Routes
app.use('/v1/api', apiRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
