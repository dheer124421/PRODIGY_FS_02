const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route - API information
app.get('/', (req, res) => {
  res.json({
    message: 'Employee Management System API',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me (protected)'
      },
      employees: {
        getAll: 'GET /api/employees (protected)',
        getOne: 'GET /api/employees/:id (protected)',
        create: 'POST /api/employees (protected)',
        update: 'PUT /api/employees/:id (protected)',
        delete: 'DELETE /api/employees/:id (protected)'
      }
    },
    status: 'Server is running'
  });
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/employees', require('./routes/employees'));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/employee_management')
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

