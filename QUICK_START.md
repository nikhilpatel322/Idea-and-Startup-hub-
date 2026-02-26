# Quick Start Guide - Student Ideas & Startup Hub

## ⚡ Fastest Way to Run (Using Local MongoDB)

### Option 1: Local MongoDB (Easiest for Testing)

#### Step 1: Install MongoDB Community Edition
- **Windows**: Download from https://www.mongodb.com/try/download/community
- Download MSI installer and run it
- MongoDB will install as a service and run automatically

#### Step 2: Start the Server
Open PowerShell and navigate to the server folder:
```powershell
cd "C:\Users\Nikhil Patel\OneDrive\Desktop\Idea startup project\startup-hub\server"
npm start
```

You should see: `Server running on port 5000`

#### Step 3: In a New PowerShell Tab, Start Frontend
```powershell
cd "C:\Users\Nikhil Patel\OneDrive\Desktop\Idea startup project\startup-hub\client"
npm run dev
```

You should see: `Local: http://localhost:5173`

#### Done! Open http://localhost:5173 in your browser

---

## Option 2: MongoDB Atlas (Cloud - Recommended for Production)

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free tier available)
3. Create a cluster (free M0 cluster)
4. Create a database user with username and password
5. Get your connection string (looks like this):
```
mongodb+srv://username:password@cluster0.mongodb.net/startup-hub?retryWrites=true&w=majority
```

### Step 2: Update .env File
Edit `server/.env`:
```
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/startup-hub?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars_long
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Step 3: Run Server & Client
Same as Option 1 (Step 2 & 3 above)

---

## ✅ Verify Everything Works

### Check Server is Running
Open browser and go to: http://localhost:5000/api/health
You should see: `{"success":true,"message":"Server is running"}`

### Check Frontend is Running
Open browser: http://localhost:5173
You should see the Startup Hub homepage

---

## 🔓 Default Admin User (After Setup)

1. Register a new account on the app
2. Open MongoDB Compass or terminal mongo
3. Run this command:
```javascript
use startup-hub
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```
4. Login and access Admin Panel at `/admin`

---

## 🛑 Troubleshooting

### Error: "ENOTFOUND _mongodb._tcp.cluster..."
- You haven't installed MongoDB locally
- **Solution**: Download MongoDB from mongodb.com/community

### Error: "Port 5000 already in use"
- Another process is using port 5000
- **Fix**: Change PORT in `server/.env` to 5001 or higher

### Frontend can't connect to backend
- Check `.env` in client folder
- Should have: `VITE_API_URL=http://localhost:5000/api`

### MongoDB connection timeout
- Check internet connection (for Atlas)
- Whitelist your IP in MongoDB Atlas: https://cloud.mongodb.com -> Network Access -> Add IP

---

## 📝 Project Paths

**Server**: 
```
C:\Users\Nikhil Patel\OneDrive\Desktop\Idea startup project\startup-hub\server
```

**Client**: 
```
C:\Users\Nikhil Patel\OneDrive\Desktop\Idea startup project\startup-hub\client
```

---

## 🧪 Test the App

1. **Register**: Click "Register" → Enter details → Submit
2. **Create Idea**: Dashboard → "Post New Idea"
3. **View Ideas**: Home page shows all approved ideas
4. **Like/Comment**: Click on an idea and interact
5. **Collaborate**: Click "Collaborate" button
6. **Admin**: Login as admin → Access `/admin` to approve ideas

---

## 🚀 That's It!

Your application is now ready. Both server and frontend are configured and ready to run.

**Happy Coding!** 💡
