# 📌 Pinterest Clone — MERN Stack

A full-stack Pinterest clone built with **MongoDB, Express, React, Node.js**, and **Cloudinary** for image storage.

---

## ✨ Features

- **Authentication** — Register / Login with JWT (token stored in localStorage)
- **Pin Feed** — Masonry grid of all pins, newest first
- **Create Pin** — Drag-and-drop image upload to Cloudinary with title, description, tags
- **Pin Detail** — Full view with like/unlike toggle and share link
- **Profile Page** — View any user's pins; edit your own username and bio
- **Protected Routes** — Create page requires login; redirects back after auth
- **Cloudinary Cleanup** — Deleting a pin also removes the image from Cloudinary

---

## 🗂️ Project Structure

```
pinterest-clone/
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── cloudinary.js      # Cloudinary config
│   ├── controllers/
│   │   ├── authController.js  # register, login, getMe
│   │   ├── pinController.js   # CRUD + like toggle
│   │   └── userController.js  # getUser, getUserPins, updateProfile
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT protect middleware
│   ├── models/
│   │   ├── User.js            # username, email, password (hashed), avatar, bio
│   │   └── Pin.js             # title, description, image, userId, likes[], tags[]
│   ├── routes/
│   │   ├── auth.js
│   │   ├── pins.js
│   │   └── users.js
│   ├── utils/
│   │   └── uploads.js         # multer + CloudinaryStorage
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── api.js          # All axios calls + JWT interceptor
    │   ├── context/
    │   │   └── AuthContext.jsx # Global auth state
    │   ├── components/
    │   │   ├── Navbar.jsx / .css
    │   │   ├── PinCard.jsx / .css
    │   │   └── ProtectedRoute.jsx
    │   ├── hooks/
    │   │   └── useToast.js
    │   ├── pages/
    │   │   ├── Home.jsx / .css
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Auth.css
    │   │   ├── CreatePin.jsx / .css
    │   │   ├── PinDetail.jsx / .css
    │   │   └── Profile.jsx / .css
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/pinterest-clone.git
cd pinterest-clone
```

### 2. Set up the Backend

```bash
cd backend
npm install
cp .env.example .env
```

Fill in your `.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/pinterest
JWT_SECRET=some_long_random_secret
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
npm run dev     # with nodemon (recommended)
# or
npm start       # plain node
```

Server runs on **http://localhost:5000**

### 3. Set up the Frontend

```bash
cd ../frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**  
It proxies `/api` requests to `http://localhost:5000` via `package.json`.

---

## 🌐 API Reference

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register → `{ token, user }` |
| POST | `/api/auth/login` | Public | Login → `{ token, user }` |
| GET | `/api/auth/me` | Private | Get current user |

### Pins
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/pins` | Public | All pins (newest first) |
| GET | `/api/pins/:id` | Public | Single pin |
| POST | `/api/pins` | Private | Create pin (multipart/form-data: `image`, `title`, `description`, `tags`) |
| DELETE | `/api/pins/:id` | Private (owner) | Delete pin + Cloudinary image |
| PUT | `/api/pins/:id/like` | Private | Like / unlike toggle |

### Users
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users/:id` | Public | Get user profile |
| GET | `/api/users/:id/pins` | Public | Get user's pins |
| PUT | `/api/users/profile` | Private | Update username / bio |

---

## ☁️ Cloudinary Setup

1. Sign up at [cloudinary.com](https://cloudinary.com) (free tier is plenty)
2. Go to **Dashboard** → copy Cloud name, API Key, API Secret
3. Paste them into your backend `.env`

Uploaded images are stored in a folder called `pinterest_clone` in your Cloudinary account and auto-optimised on upload.

---

## 🔧 Environment Variables

| Variable | Where | Description |
|----------|-------|-------------|
| `MONGO_URI` | backend | MongoDB Atlas connection string |
| `JWT_SECRET` | backend | Secret key for signing tokens |
| `JWT_EXPIRES_IN` | backend | Token TTL, e.g. `7d` |
| `CLOUDINARY_CLOUD_NAME` | backend | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | backend | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | backend | Your Cloudinary API secret |

---

## 📤 Pushing to GitHub

```bash
# From the root pinterest-clone/ folder
git init
git add .
git commit -m "feat: initial MERN Pinterest clone"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/pinterest-clone.git
git branch -M main
git push -u origin main
```

> ⚠️ Make sure `.env` is in `.gitignore` (it already is) — never commit real secrets.

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express 4 |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Image storage | Cloudinary + multer-storage-cloudinary |
| Styling | Plain CSS with CSS variables |

---

## 📄 License

MIT
