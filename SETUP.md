# Setup Instructions

## Prerequisites
- Node.js v14 or higher
- MongoDB Atlas account
- npm or yarn

## Backend Setup

1. Navigate to server directory
   ```bash
   cd server
   ```

2. Create `.env` file from template
   ```bash
   cp .env.example .env
   ```

3. Update `.env` with:
   - MongoDB Atlas connection string
   - JWT secret key
   - Port (default: 5000)

4. Install dependencies
   ```bash
   npm install
   ```

5. Start server
   ```bash
   npm start
   # or with auto-reload
   npm run dev
   ```

## Frontend Setup

1. Navigate to client directory
   ```bash
   cd client
   ```

2. Create `.env` file from template
   ```bash
   cp .env.example .env
   ```

3. Install dependencies
   ```bash
   npm install
   ```

4. Start development server
   ```bash
   npm run dev
   ```

## Default Access

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## First Time Setup

1. Register as a student user
2. Create admin user in MongoDB:
   ```javascript
   db.users.updateOne(
     { email: "your-admin-email@example.com" },
     { $set: { role: "admin" } }
   )
   ```
3. Login with admin account
4. Access admin panel at `/admin`

## MongoDB Connection

Replace in `.env`:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/startup-hub?retryWrites=true&w=majority
```

## Build for Production

Backend:
```bash
# Backend is ready to deploy as-is
npm start
```

Frontend:
```bash
npm run build
# Upload dist/ folder to your hosting
```

## Troubleshooting

- Port 5000 in use: Change PORT in .env
- MongoDB connection error: Check connection string
- CORS error: Ensure CLIENT_URL matches frontend URL
- Image upload fails: Check uploads/ folder permissions

## Environment Variables

### Server (.env)
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_min_32_chars
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## Development Tips

- Use Postman for testing APIs
- Check browser console for frontend errors
- Check terminal for backend errors
- MongoDB Atlas provides free tier for development
- Use nodemon for auto-reload during development

## Project Completion Status

✅ Backend fully implemented
✅ Frontend fully implemented
✅ Authentication system
✅ CRUD operations
✅ Admin panel
✅ User profile management
✅ Search and filtering
✅ Pagination
✅ Error handling
✅ Responsive design
✅ All required features

Ready for deployment!
