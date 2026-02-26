# Student Ideas & Startup Hub

A full-stack MERN web application for students to post, discover, and collaborate on startup ideas.

## Features

- ✅ User authentication with JWT
- ✅ Post and manage startup ideas
- ✅ Like and comment on ideas
- ✅ Request collaboration on ideas
- ✅ Admin approval/rejection system
- ✅ Profile image upload
- ✅ Role-based access control
- ✅ Search and filter ideas by domain
- ✅ Pagination support
- ✅ Dashboard with statistics
- ✅ Responsive design

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File uploads

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Context API** - State management

## Installation

### Prerequisites
- Node.js v14+
- MongoDB Atlas account
- Git

### Backend Setup

1. Navigate to server directory
```bash
cd server
```

2. Copy and configure environment variables
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string and JWT secret

4. Install dependencies
```bash
npm install
```

5. Start the server
```bash
npm start
# or for development
npm run dev
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory
```bash
cd client
```

2. Copy and configure environment variables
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

Frontend runs on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/upload-image` - Upload profile image

### Ideas
- `POST /api/ideas` - Create idea
- `GET /api/ideas` - Get approved ideas
- `GET /api/ideas/:id` - Get idea details
- `PUT /api/ideas/:id` - Update idea
- `DELETE /api/ideas/:id` - Delete idea
- `PUT /api/ideas/like/:id` - Like/unlike idea
- `POST /api/ideas/comment/:id` - Add comment
- `POST /api/ideas/collaborate/:id` - Request collaboration

### Admin
- `GET /api/admin/ideas` - Get all ideas
- `PUT /api/admin/approve/:id` - Approve idea
- `PUT /api/admin/reject/:id` - Reject idea
- `DELETE /api/admin/delete/:id` - Delete idea
- `GET /api/admin/stats` - Dashboard stats

## Project Structure

```
startup-hub/
├── server/
│   ├── config/          # Database config
│   ├── models/          # MongoDB schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── uploads/         # User uploads
│   ├── server.js        # Entry point
│   └── package.json
├── client/
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── context/     # Context API
│   │   ├── services/    # API services
│   │   ├── App.jsx      # Main component
│   │   └── main.jsx     # Entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## Usage

### For Students
1. Register and create an account
2. Post your startup ideas
3. Discover other students' ideas
4. Like, comment, and collaborate on ideas
5. Track your ideas in dashboard

### For Admins
1. Login as admin
2. Review pending ideas
3. Approve or reject ideas
4. View dashboard statistics

## Key Features Explained

### Authentication
- Secure JWT-based authentication
- Password hashing with bcryptjs
- Protected routes

### Collaboration System
- Request to collaborate on ideas
- Idea author can accept/reject requests
- Track collaborators

### Approval System
- All new ideas start in pending status
- Admin reviews and approves/rejects
- Only approved ideas visible to public

### Dashboard
- Personal statistics
- Manage your ideas
- Edit or delete ideas

## Future Enhancements

- Email notifications
- Real-time notifications with Socket.io
- Advanced search with full-text search
- Analytics dashboard
- User messaging
- Ratings and reviews
- Export ideas to PDF
- Idea voting system
- Team collaboration workspace

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- CORS configuration
- Input validation
- Protected routes
- Role-based access control
- File upload validation

## Performance Considerations

- Pagination for idea lists
- Indexed MongoDB queries
- Optimized component rendering
- Lazy loading of images

## Error Handling

- Comprehensive error messages
- Try-catch blocks
- Validation middleware
- User-friendly toast notifications

## Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Open a pull request

## License

MIT

## Support

For issues or questions, please open an issue in the repository.

## Contact

For more information, contact the development team.

---

**Built with ❤️ for student innovation**
