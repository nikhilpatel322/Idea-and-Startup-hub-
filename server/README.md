# Student Ideas & Startup Hub - Backend

## Project Overview

This is the backend server for the Student Ideas & Startup Hub platform built with Node.js, Express.js, and MongoDB.

## Features

- User authentication with JWT
- CRUD operations for startup ideas
- Like and comment functionality
- Collaboration request system
- Admin approval/rejection system
- Profile image upload
- Role-based access control
- Input validation and error handling

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Multer** - File upload handling
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## Setup Instructions

### Prerequisites

- Node.js v14+
- MongoDB Atlas account
- Git

### Installation

1. Copy `.env.example` to `.env` and fill in your MongoDB connection string

```bash
cp .env.example .env
```

2. Install dependencies

```bash
npm install
```

3. Start the server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication Routes

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### User Routes

- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)
- `POST /api/users/upload-image` - Upload profile image (Protected)

### Idea Routes

- `POST /api/ideas` - Create new idea (Protected)
- `GET /api/ideas` - Get all approved ideas
- `GET /api/ideas/:id` - Get idea by ID
- `GET /api/ideas/user/:userId` - Get user's ideas
- `PUT /api/ideas/:id` - Update idea (Protected, Owner only)
- `DELETE /api/ideas/:id` - Delete idea (Protected, Owner only)
- `PUT /api/ideas/like/:id` - Like/Unlike idea (Protected)
- `POST /api/ideas/comment/:id` - Add comment (Protected)
- `POST /api/ideas/collaborate/:id` - Request collaboration (Protected)
- `PUT /api/ideas/collaborate/respond/:ideaId/:requestId` - Respond to collaboration (Protected)

### Admin Routes (Protected, Admin only)

- `GET /api/admin/ideas` - Get all ideas
- `PUT /api/admin/approve/:id` - Approve idea
- `PUT /api/admin/reject/:id` - Reject idea
- `DELETE /api/admin/delete/:id` - Delete idea
- `GET /api/admin/stats` - Get dashboard statistics

## Authentication

The API uses JWT token-based authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## File Structure

```
server/
├── config/          # Database configuration
├── models/          # Mongoose schemas
├── controllers/     # Business logic
├── routes/          # API routes
├── middleware/      # Custom middleware
├── uploads/         # Uploaded files directory
├── server.js        # Main application file
└── package.json     # Dependencies
```

## Future Enhancements

- Email notifications
- Advanced search and filtering
- Real-time notifications with Socket.io
- Analytics dashboard
- User messaging system
- Idea categories and subcategories
- Rating and review system
- Export ideas to PDF
