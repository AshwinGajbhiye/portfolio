# Summer of Bitcoin Portfolio - MERN Stack

A modern, full-stack portfolio website built with the MERN (MongoDB, Express, React, Node.js) stack, showcasing Bitcoin and blockchain development work.

## 🚀 Features

- **Dynamic Portfolio**: Manage projects, contributions, and achievements through RESTful APIs
- **Bitcoin-themed Design**: Modern, animated UI with Bitcoin-inspired aesthetics
- **Responsive Layout**: Fully responsive design that works on all devices
- **Real-time Updates**: Fetch and display data dynamically from MongoDB
- **Contact Form**: Integrated contact form with email functionality
- **Three.js Animations**: Interactive 3D animations and particle effects

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Three.js** - 3D graphics and animations
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Nodemailer** - Email sending
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## 🔧 Installation

### 1. Clone the repository
```bash
cd portfolio_sob
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Add your MongoDB URI and email credentials
```

Configure your `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Configure your `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Start MongoDB
Make sure MongoDB is running on your system:
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### Start Backend Server
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
portfolio_sob/
├── backend/
│   ├── models/           # MongoDB schemas
│   │   ├── Project.js
│   │   ├── Contribution.js
│   │   └── Achievement.js
│   ├── routes/           # API routes
│   │   ├── projects.js
│   │   ├── contributions.js
│   │   ├── achievements.js
│   │   └── contact.js
│   ├── server.js         # Express server
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/   # React components
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── About.jsx
    │   │   ├── Contributions.jsx
    │   │   ├── Projects.jsx
    │   │   ├── Achievements.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Footer.jsx
    │   │   └── Loader.jsx
    │   ├── services/     # API integration
    │   │   └── api.js
    │   ├── App.jsx       # Main app component
    │   ├── main.jsx      # Entry point
    │   └── index.css     # Global styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── package.json
    └── .env.example
```

## 🔌 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Contributions
- `GET /api/contributions` - Get all contributions
- `GET /api/contributions/project/:project` - Get contributions by project
- `GET /api/contributions/:id` - Get contribution by ID
- `POST /api/contributions` - Create new contribution
- `PATCH /api/contributions/:id` - Update contribution
- `DELETE /api/contributions/:id` - Delete contribution

### Achievements
- `GET /api/achievements` - Get all achievements
- `GET /api/achievements/:id` - Get achievement by ID
- `POST /api/achievements` - Create new achievement
- `PATCH /api/achievements/:id` - Update achievement
- `DELETE /api/achievements/:id` - Delete achievement

### Contact
- `POST /api/contact` - Send contact message

## 📝 Adding Data

You can add data to your portfolio through:

1. **API Endpoints**: Use tools like Postman or curl to POST data
2. **MongoDB Compass**: Directly add documents to collections
3. **Admin Panel** (Future Enhancement): Build an admin interface

Example: Adding a project via curl
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Bitcoin Payment Gateway",
    "description": "A decentralized payment solution",
    "technologies": ["React", "Node.js", "Bitcoin"],
    "githubUrl": "https://github.com/username/project",
    "category": "bitcoin",
    "featured": true
  }'
```

## 🎨 Customization

### Colors
Edit colors in [tailwind.config.js](frontend/tailwind.config.js):
```javascript
colors: {
  'bitcoin-orange': '#F7931A',
  'electric-blue': '#00D4FF',
  // Add your custom colors
}
```

### Fonts
Fonts are loaded from Google Fonts in [index.html](frontend/index.html):
- Space Grotesk (primary)
- JetBrains Mono (monospace)

## 📦 Building for Production

### Frontend
```bash
cd frontend
npm run build
```
Build output will be in `frontend/dist/`

### Backend
```bash
cd backend
npm start
```

## 🌐 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder
3. Set environment variable: `VITE_API_URL`

### Backend (Heroku/Railway/Render)
1. Push code to GitHub
2. Connect to deployment platform
3. Set environment variables from `.env`
4. Use MongoDB Atlas for cloud database

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for your own portfolio!

## 👤 Author

**Ashwin Gajbhiye**
- GitHub: [@ashwin](https://github.com/ashwin)
- LinkedIn: [ashwin-gajbhiye](https://linkedin.com/in/ashwin)
- Email: ashwin@example.com

## 🙏 Acknowledgments

- Summer of Bitcoin Program
- BTCPay Server Community
- React and MongoDB Communities

---

Built with ❤️ and ₿
