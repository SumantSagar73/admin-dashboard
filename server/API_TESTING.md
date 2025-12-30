# Authentication API Testing Guide

## Base URL
```
http://localhost:5000/api
```

## Endpoints

### 1. Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "role": "user"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Test User",
    "email": "test@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2025-12-30T13:12:47.123Z"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

### 2. Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "admin@admin.com",
  "password": "admin123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "email": "admin@admin.com",
    "role": "admin",
    "isActive": true,
    "lastLogin": "2025-12-30T13:12:47.123Z",
    "createdAt": "2025-12-29T10:00:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@admin.com",
    "password": "admin123"
  }'
```

---

### 3. Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer <your_token_here>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "email": "admin@admin.com",
    "role": "admin",
    "isActive": true,
    "lastLogin": "2025-12-30T13:12:47.123Z",
    "createdAt": "2025-12-29T10:00:00.000Z"
  }
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Test Credentials (After Seeding)

### Admin Account
```
Email: admin@admin.com
Password: admin123
```

### Regular User Account
```
Email: john@example.com
Password: password123
```

---

## Error Responses

### 400 - Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

### 401 - Unauthorized (Invalid Credentials)
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 401 - Unauthorized (No Token)
```json
{
  "success": false,
  "message": "Not authorized to access this route. Please login."
}
```

### 401 - Unauthorized (Expired Token)
```json
{
  "success": false,
  "message": "Token has expired. Please login again."
}
```

### 403 - Forbidden (Inactive Account)
```json
{
  "success": false,
  "message": "Your account has been deactivated. Please contact administrator."
}
```

---

## Testing Workflow

### 1. Seed Database
```bash
npm run seed
```

### 2. Start Server
```bash
npm run dev
```

### 3. Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New User",
    "email": "newuser@example.com",
    "password": "password123"
  }'
```

### 4. Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@admin.com",
    "password": "admin123"
  }'
```

### 5. Save Token
Copy the token from login response.

### 6. Test Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Using Postman

1. **Import Collection:** Create requests for each endpoint
2. **Environment Variable:** Save token as `{{token}}`
3. **Authorization:** Use Bearer Token type with `{{token}}`
4. **Test Scripts:** Add automatic token saving:

```javascript
// In login request's "Tests" tab
pm.environment.set("token", pm.response.json().token);
```

---

## Common Issues

### "User already exists"
- Email is already registered
- Use a different email or clear database with `npm run seed`

### "Invalid token"
- Token is malformed or incorrect
- Get a new token by logging in again

### "Token has expired"
- Token expired (default: 24h)
- Login again to get a new token

### "Not authorized"
- Missing Authorization header
- Check that header format is: `Bearer <token>`
