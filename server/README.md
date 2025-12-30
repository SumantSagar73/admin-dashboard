# Admin Dashboard - Backend Server

## 📋 Overview
This is the backend server for the Admin Dashboard with Analytics & Reporting system. Built with Node.js, Express.js, and MongoDB.

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** bcryptjs for password hashing

## 📁 Project Structure
```
server/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   ├── User.js            # User schema
│   └── Activity.js        # Activity/Analytics schema
├── routes/               # API routes (to be added)
├── controllers/          # Route controllers (to be added)
├── middleware/           # Custom middleware (to be added)
├── utils/                # Helper functions (to be added)
├── .env                  # Environment variables
├── .env.example          # Environment template
├── server.js             # Main server file
└── package.json          # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Configure environment variables:**
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your configuration
```

3. **Environment Variables:**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/admin-dashboard
JWT_SECRET=your_secret_key
JWT_EXPIRE=24h
CLIENT_URL=http://localhost:3000
```

### Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## 📡 API Endpoints

### Health Check
- `GET /api/health` - Check server status

### Coming Soon
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/users` - Get all users (Admin only)
- `GET /api/analytics/metrics` - Get dashboard metrics (Admin only)

## 📊 Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: ['admin', 'user'],
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Activity Model
```javascript
{
  userId: ObjectId,
  type: ['signup', 'login', 'sale', 'logout', 'profile_update'],
  amount: Number,
  metadata: Map,
  createdAt: Date
}
```

## 🔒 Security Features
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Input validation
- CORS configuration

## 📝 Development Status

✅ **Phase 1 - Completed:**
- Express server setup
- MongoDB connection
- Environment configuration

✅ **Phase 2 - Completed:**
- User model with validation
- Activity model with analytics support
- Database indexes for performance

🚧 **Coming Next:**
- Authentication routes and controllers
- JWT middleware
- User management APIs
- Analytics endpoints

## 🧪 Testing
```bash
# Test health endpoint
curl http://localhost:5000/api/health
```

## 📚 Version Information
- Node.js: v14+
- Express: ^4.18.2
- Mongoose: ^8.0.3
- MongoDB: v4.4+

## 👨‍💻 Author
Admin Dashboard Development Team

## 📄 License
ISC
