# Admin Dashboard & Analytics Platform

A modern, responsive MERN stack Admin Dashboard featuring real-time data visualization, user management with role-based access control (RBAC), and report generation capabilities. Built with React 19, Vite, and Node.js.

A modern, responsive MERN stack Admin Dashboard featuring real-time data visualization, user management with role-based access control (RBAC), and report generation capabilities. Built with React 19, Vite, and Node.js.

## 🚀 Features

### 📊 Analytics & Visualization
- **Interactive Charts**: Dynamic Bar (Revenue), Line (Growth), and Pie (User Status) charts using `Recharts`.
- **Real-time Metrics**: KPI cards for Total Users, Active Sessions, Signups, and Revenue.
- **Data Filtering**: Backend-powered date range filtering logic for accurate trend analysis.

### 🛡️ User Management & Security
- **Role-Based Access Control (RBAC)**: secure Admin vs. User privileges.
- **CRUD Operations**: Create, Read, Update, and Delete users efficiently.
- **Status Toggling**: One-click activation/deactivation of user accounts.
- **Secure Auth**: JWT-based session management and Bcrypt password hashing.

### 🎨 UI/UX Design
- **Modern Aesthetic**: Clean, professional interface built with **Tailwind CSS**.
- **Responsive Layout**: Fully mobile-compatible sidebar and grid layouts.
- **Feedback Systems**: Toast notifications for all async actions (success/error states).

---

## 🛠️ Technology Stack

### Frontend (`/client`)
- **Core**: React 19, Vite 7.2
- **Styling**: Tailwind CSS 3.4, PostCSS
- **Routing**: React Router DOM 7
- **Visualization**: Recharts 3.6
- **HTTP Client**: Axios 1.13
- **Icons**: React Icons (Feather)

### Backend (`/server`)
- **Runtime**: Node.js
- **Framework**: Express.js 4.18
- **Database**: MongoDB (Mongoose 8.0)
- **Authentication**: JSONWebToken (JWT), BcryptJS
- **Validation**: Express Validator
- **Security**: CORS, Dotenv

---

## 📂 Project Structure

```bash
admin-dashboard/
├── client/                 # Frontend React Application
│   ├── src/
│   │   ├── components/     # Reusable UI components (Sidebar, MetricCard)
│   │   ├── context/        # Global State (AuthContext)
│   │   ├── pages/          # View Controllers (Dashboard, Analytics, Users)
│   │   ├── services/       # API Integration Services
│   │   └── utils/          # Helpers & Constants
│   └── package.json
│
├── server/                 # Backend Node.js API
│   ├── config/             # DB Connection Logic
│   ├── controllers/        # Request Handlers
│   ├── middleware/         # Auth & Validation Middleware
│   ├── models/             # Mongoose Schemas (User, Activity)
│   ├── routes/             # API Route Definitions
│   ├── utils/              # Seeders & Helpers
│   └── server.js           # Entry Point
│
└── README.md               # Project Documentation
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (Local instance or Atlas Connection URI)

### 1. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/admin-dashboard
JWT_SECRET=your_super_secret_key_123
```

Start the backend server (runs on port 5000):
```bash
npm run dev
```

### 2. Frontend Setup
Open a new terminal, navigate to the client directory:
```bash
cd client
npm install
```

Create a `.env` file in the `client` directory (optional if using default):
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```

### 3. Database Seeding (Optional)
To populate the database with dummy data for testing charts and users:
```bash
# From server directory
npm run seed
```

---

## 🧪 Default Credentials

Use these credentials to log in and test the RBAC features:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@admin.com` | `admin123` |
| **User** | `rajesh@indiacorp.com` | `password123` |

---

## 📸 Project Screenshots

Here are the latest screenshots from the application:

<div style="display: flex; flex-wrap: wrap; gap: 10px;">

![Screenshot 1](./screenshots/Screenshot%20(812).png)
![Screenshot 2](./screenshots/Screenshot%20(813).png)
![Screenshot 3](./screenshots/Screenshot%20(814).png)
![Screenshot 4](./screenshots/Screenshot%20(815).png)
![Screenshot 5](./screenshots/Screenshot%20(816).png)
![Screenshot 6](./screenshots/Screenshot%20(817).png)

</div>

---

## 🛡️ License
This project is for educational/assessment purposes.
