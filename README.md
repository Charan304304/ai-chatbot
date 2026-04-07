# 🤖 AI Chatbot — Full Stack Web Application

A production-ready AI chatbot web application built with React, Node.js, MongoDB, and OpenRouter AI. Supports multiple chat sessions, real-time AI responses, user authentication, and persistent chat history with timestamps.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![React](https://img.shields.io/badge/react-18.x-61DAFB)
![MongoDB](https://img.shields.io/badge/mongodb-atlas-green)

---

## 🌐 Live Demo

- **Frontend:** [https://your-app.vercel.app](https://your-app.vercel.app)
- **Backend API:** [https://your-api.onrender.com](https://your-api.onrender.com)

> Replace these links after deployment

---

## ✨ Features

- 🔐 **User Authentication** — Register and login with JWT-based auth
- 💬 **Multi-Session Chat** — Create, rename, and delete multiple chat sessions
- 🤖 **AI Responses** — Powered by Mistral 7B via OpenRouter (free tier)
- 🕐 **Timestamps** — Every message shows date and time
- 📜 **Persistent History** — All chats saved to MongoDB Atlas
- 📱 **Responsive UI** — Works on desktop and mobile
- ⚡ **Fast & Lightweight** — Vite-powered frontend, Express backend

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Tailwind CSS v3 | Styling |
| React Router v6 | Client-side routing |
| Axios | HTTP requests |
| Vite | Build tool |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express | REST API server |
| MongoDB + Mongoose | Database & ODM |
| JWT + bcryptjs | Authentication |
| Axios | OpenRouter API calls |
| dotenv | Environment config |

### Services
| Service | Purpose | Cost |
|---|---|---|
| MongoDB Atlas | Cloud database | Free M0 tier |
| OpenRouter | AI model API | Free tier |
| Vercel | Frontend hosting | Free |
| Render | Backend hosting | Free |

---

## 📁 Project Structure
ai-chatbot/
├── client/                     # React Frontend
│   └── src/
│       ├── components/         # Reusable UI components
│       ├── pages/              # Route-level page components
│       ├── context/            # Global state (Auth)
│       ├── hooks/              # Custom React hooks
│       └── services/           # API call functions
│
├── server/                     # Node.js Backend
│   ├── config/                 # Database connection
│   ├── controllers/            # Route handler logic
│   ├── middleware/             # Auth & error middleware
│   ├── models/                 # Mongoose schemas
│   ├── routes/                 # Express route definitions
│   └── services/               # OpenRouter AI service
│
└── README.md
---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- [Git](https://git-scm.com/)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- A free [OpenRouter](https://openrouter.ai) account

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ai-chatbot.git
cd ai-chatbot
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file inside the `server/` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
OPENROUTER_API_KEY=your_openrouter_api_key
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

You should see:
Server running on port 5000
MongoDB Connected: cluster0.xxxxx.mongodb.net
### 3. Frontend Setup

Open a new terminal:
```bash
cd client
npm install
```

Create a `.env` file inside the `client/` folder:
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔌 API Reference

### Auth Routes

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

### Session Routes

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| GET | `/api/sessions` | Get all sessions | ✅ Yes |
| POST | `/api/sessions` | Create new session | ✅ Yes |
| PUT | `/api/sessions/:id` | Rename session | ✅ Yes |
| DELETE | `/api/sessions/:id` | Delete session | ✅ Yes |

### Chat Routes

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| GET | `/api/chat/:sessionId` | Get messages | ✅ Yes |
| POST | `/api/chat/:sessionId` | Send message | ✅ Yes |

### Example Request — Send Message
```bash
POST /api/chat/64f8a2b3c1234567890abcde
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "content": "Explain how React hooks work"
}
```

### Example Response
```json
{
  "userMessage": {
    "_id": "64f8a2b3c1234567890abcdf",
    "sessionId": "64f8a2b3c1234567890abcde",
    "role": "user",
    "content": "Explain how React hooks work",
    "createdAt": "2024-11-15T10:30:00.000Z"
  },
  "aiMessage": {
    "_id": "64f8a2b3c1234567890abce0",
    "sessionId": "64f8a2b3c1234567890abcde",
    "role": "assistant",
    "content": "React hooks are functions that let you use state and other React features in functional components...",
    "createdAt": "2024-11-15T10:30:02.000Z"
  }
}
```

---

## 🗄️ Database Schema

### User
```js
{
  username:  String,   // unique, min 3 chars
  email:     String,   // unique, lowercase
  password:  String,   // bcrypt hashed
  createdAt: Date,
  updatedAt: Date
}
```

### Session
```js
{
  userId:    ObjectId, // ref → User
  title:     String,   // auto-set from first message
  model:     String,   // AI model used
  createdAt: Date,
  updatedAt: Date
}
```

### Message
```js
{
  sessionId: ObjectId, // ref → Session
  role:      String,   // "user" or "assistant"
  content:   String,   // message text
  createdAt: Date      // used as timestamp
}
```

---

## 🌍 Deployment

### Frontend → Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Set root directory to `client`
4. Add environment variable: `VITE_API_URL=https://your-api.onrender.com`
5. Click Deploy

### Backend → Render

1. Go to [render.com](https://render.com) and create a new Web Service
2. Connect your GitHub repo
3. Set root directory to `server`
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Add all environment variables from your `.env` file
7. Click Deploy

---

## 🔒 Environment Variables

### Server (`server/.env`)

| Variable | Description |
|---|---|
| `PORT` | Port the server runs on (default 5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `OPENROUTER_API_KEY` | Your OpenRouter API key |
| `CLIENT_URL` | Frontend URL for CORS |

### Client (`client/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

---

## 🧪 Testing the API

Import this into [Thunder Client](https://www.thunderclient.com/) (VS Code extension) or Postman:

1. **Register** → `POST http://localhost:5000/api/auth/register`
```json
   { "username": "testuser", "email": "test@test.com", "password": "123456" }
```

2. **Login** → `POST http://localhost:5000/api/auth/login`
```json
   { "email": "test@test.com", "password": "123456" }
```
   Copy the `token` from the response.

3. **Create Session** → `POST http://localhost:5000/api/sessions`
   Header: `Authorization: Bearer <token>`

4. **Send Message** → `POST http://localhost:5000/api/chat/<sessionId>`
   Header: `Authorization: Bearer <token>`
```json
   { "content": "Hello, how are you?" }
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|---|---|
| `MongoDB connection failed` | Check your MONGO_URI in `.env` and whitelist your IP in Atlas |
| `CORS error in browser` | Make sure CLIENT_URL in `.env` matches your frontend URL exactly |
| `401 Unauthorized` | JWT token missing or expired — log in again |
| `OpenRouter 429 error` | Rate limit hit — wait 1 minute and retry |
| `Tailwind styles not applying` | Check `index.css` has the three `@tailwind` directives |

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [your-linkedin](https://linkedin.com/in/your-linkedin)

---

## ⭐ Show Your Support

If you found this project helpful, please consider giving it a ⭐ on GitHub!