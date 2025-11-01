# Employee Management System

A full-stack web application built with the MERN stack (MongoDB, Express.js, React, Node.js) that allows administrators to perform CRUD operations on employee records with proper authentication and validation.

## Features

- **Authentication System**: Secure admin login with JWT tokens
- **Employee CRUD Operations**: Create, Read, Update, and Delete employee records
- **Data Validation**: Comprehensive validation on both frontend and backend
- **Search Functionality**: Search employees by name, email, or position
- **Pagination**: Efficient data display with pagination
- **Responsive Design**: Modern and mobile-friendly UI
- **Protected Routes**: All employee operations require authentication

## Technology Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for data validation

### Frontend
- React.js
- React Router for navigation
- Axios for API calls
- CSS for styling

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas account)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd PRODIGY_FSWD_02
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` and set your configuration. The `.env.example` file contains:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/employee_management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_minimum_32_characters
```

**Important**: 
- Change `JWT_SECRET` to a strong, random string in production!
- Generate a secure secret using: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- Never commit your `.env` file to Git (it's already in `.gitignore`)

### 4. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

**Note**: This project uses Vite instead of Create React App for faster development and better performance.

## Running the Application

### 1. Set Up MongoDB

You have two options for MongoDB:

#### Option A: Using MongoDB Compass (Recommended for Beginners)

**MongoDB Compass is perfect for this project!** It provides a GUI to manage your database.

1. **Download and Install MongoDB Compass**:
   - Download from: https://www.mongodb.com/try/download/compass
   - Install the application

2. **Start MongoDB Service**:
   - If you have MongoDB installed locally, make sure the MongoDB service is running
   - On Windows: It might start automatically, or you can start it from Services
   - On Linux/Mac: Run `sudo systemctl start mongod` or `brew services start mongodb-community`

3. **Connect in MongoDB Compass**:
   - Open MongoDB Compass
   - Use the default connection string: `mongodb://localhost:27017`
   - Click "Connect"
   - You'll see your databases appear after the app creates them

4. **Database Creation**:
   - The database `employee_management` will be automatically created when you first run the backend
   - Collections (`admins` and `employees`) will be created automatically when you register an admin or add an employee

#### Option B: Using MongoDB Atlas (Cloud - No Local Installation Needed)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Get your connection string
4. Update `MONGODB_URI` in `.env` with your Atlas connection string
5. Whitelist your IP address in Atlas settings

### 2. Start the Backend Server

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Start the Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm run dev
# OR
npm start
```

The frontend will run on `http://localhost:3000` (Vite will automatically open it)

## Initial Setup

### Create Admin Account

You have two options to create an admin account:

#### Option 1: Using the Registration Page (Recommended)
1. Start both backend and frontend servers
2. Navigate to `http://localhost:3000/register`
3. Fill in the registration form with:
   - Username (3-30 characters)
   - Email
   - Password (minimum 6 characters)
   - Confirm Password
4. Click "Register" - you'll be automatically logged in and redirected to the dashboard

#### Option 2: Using API Endpoint
1. Start the backend server
2. Use the registration endpoint to create an admin account:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Or use Postman/Thunder Client to make the request.

**Note**: For production, you may want to remove or restrict the registration endpoint.

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new admin (development only)
- `POST /api/auth/login` - Login admin
- `GET /api/auth/me` - Get current admin info (protected)

### Employees (All protected routes - require authentication token)

- `GET /api/employees` - Get all employees (with pagination and search)
  - Query params: `page`, `limit`, `search`, `department`
- `GET /api/employees/:id` - Get single employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Authentication

All employee routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Project Structure

```
PRODIGY_FSWD_02/
├── backend/
│   ├── models/
│   │   ├── Admin.js
│   │   └── Employee.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── employees.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── index.html (Vite entry point)
│   ├── vite.config.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── PrivateRoute.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   └── EmployeeForm.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcrypt before storage
2. **JWT Authentication**: Secure token-based authentication
3. **Protected Routes**: All employee operations require valid authentication
4. **Input Validation**: Both frontend and backend validation
5. **SQL Injection Protection**: Using Mongoose ODM prevents injection attacks
6. **CORS Configuration**: Configured for secure cross-origin requests

## Validation Rules

### Employee Fields:
- **First Name**: Required, max 50 characters
- **Last Name**: Required, max 50 characters
- **Email**: Required, valid email format, unique
- **Phone**: Required, valid phone format
- **Position**: Required, max 100 characters
- **Department**: Required, max 100 characters
- **Salary**: Required, positive number
- **Date of Hire**: Required, valid date
- **Address**: Optional, max 200 characters

## Usage

1. **Login**: Use your admin credentials to log in
2. **View Employees**: See all employees in a table format
3. **Search**: Use the search bar to find specific employees
4. **Add Employee**: Click "Add New Employee" button
5. **Edit Employee**: Click "Edit" button on any employee row
6. **Delete Employee**: Click "Delete" button (with confirmation)
7. **Logout**: Click the logout button in the navbar

## Using MongoDB Compass

After starting your backend server and creating your first admin account, you can:

1. **View Your Database**:
   - In MongoDB Compass, you'll see the `employee_management` database
   - Click on it to expand and see collections

2. **View Collections**:
   - `admins` - Contains admin user accounts (passwords are hashed)
   - `employees` - Contains all employee records

3. **Browse Data**:
   - Click on any collection to view documents
   - See the structure of your data
   - Edit documents manually if needed (use with caution)

4. **Useful Features**:
   - **Schema Validation**: See the structure of your documents
   - **Indexes**: View indexes on email fields
   - **Data Explorer**: Query and filter data
   - **Document Editor**: Manually edit records (be careful with validation)

## Troubleshooting

### MongoDB Connection Issues
- **Using MongoDB Compass**: 
  - Ensure MongoDB service is running on your system
  - Use connection string: `mongodb://localhost:27017`
  - If connection fails, check if MongoDB service is started
- **Check the `MONGODB_URI`** in `.env` file
- **For MongoDB Atlas**: Ensure your IP is whitelisted and connection string is correct

#### Can't Connect via Compass
- Make sure MongoDB is installed and running
- Check if port 27017 is not blocked by firewall
- Verify MongoDB service status (Windows: Services, Linux: `systemctl status mongod`)

### Port Already in Use
- Change the PORT in `.env` file for backend
- Vite default port (3000) can be changed in `frontend/vite.config.js` in the `server.port` field

### CORS Errors
- Ensure backend is running
- Check that the proxy is set correctly in `frontend/vite.config.js` (server.proxy configuration)

## Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong, random string
2. Set `NODE_ENV=production`
3. Use a production MongoDB instance (MongoDB Atlas recommended)
4. Remove or restrict the registration endpoint
5. Set up proper CORS origins
6. Use environment variables for all sensitive data
7. Enable HTTPS
8. Set up proper error logging
9. Consider adding rate limiting
10. Build the React app: `npm run build` in frontend directory

## License

This project is for educational purposes.

## Author

Developed as part of PRODIGY_FSWD_02 project

