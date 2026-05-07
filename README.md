# AutoExpert Karachi – MERN Stack Application

A full-stack MERN (MongoDB, Express, React, Node.js) web application for AutoExpert Karachi — a mobile mechanic and car inspection service.

---

## 📁 Folder Structure

```
autoexpert/
├── backend/
│   ├── controllers/
│   │   ├── bookingController.js   # Booking CRUD logic
│   │   └── chatController.js      # Gemini AI proxy (key stays server-side)
│   ├── models/
│   │   └── Booking.js             # Mongoose schema
│   ├── routes/
│   │   ├── bookingRoutes.js
│   │   └── chatRoutes.js
│   ├── .env.example               # ← copy to .env and fill in values
│   ├── package.json
│   └── server.js                  # Express entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Hero.jsx
    │   │   ├── Services.jsx
    │   │   ├── WhyUs.jsx
    │   │   ├── Inspection.jsx
    │   │   ├── CtaBanner.jsx
    │   │   ├── BookingModal.jsx    # Functional booking form
    │   │   ├── Chatbot.jsx         # AI chat widget (calls backend)
    │   │   └── Footer.jsx
    │   ├── hooks/
    │   │   └── useBooking.js       # Form state + API call
    │   ├── styles/
    │   │   └── global.css          # All original custom CSS
    │   ├── api.js                  # Axios instance
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Quick Start

### 1. Clone / unzip the project

### 2. Set up the Backend

```bash
cd backend
cp .env.example .env
# Edit .env — add your GEMINI_API_KEY and MONGO_URI
npm install
npm run dev        # starts on http://localhost:5000
```

### 3. Set up the Frontend

```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:5173
```

The Vite dev server automatically proxies `/api` requests to `localhost:5000`.

---

## 🔑 Environment Variables (backend/.env)

| Variable         | Description                              |
|------------------|------------------------------------------|
| `PORT`           | Express server port (default `5000`)     |
| `MONGO_URI`      | MongoDB connection string                |
| `GEMINI_API_KEY` | Your Google Gemini API key               |
| `CLIENT_ORIGIN`  | React app URL for CORS (default `http://localhost:5173`) |

---

## 🛡️ Security Highlights

- **API key never exposed** to the browser — Gemini is called from the backend only
- **Helmet.js** sets secure HTTP headers
- **Rate limiting** — 100 req/15min globally, 10 req/15min on `/api/chat`
- **CORS** restricted to your frontend origin
- **Mongoose validation** + controller-level checks on all inputs
- **`.env` is gitignored** — never committed

---

## 📡 API Endpoints

| Method | Endpoint        | Description                |
|--------|-----------------|----------------------------|
| POST   | /api/bookings   | Submit a service booking   |
| GET    | /api/bookings   | List all bookings (admin)  |
| POST   | /api/chat       | Send message to Gemini AI  |
| GET    | /api/health     | Server health check        |

---

## 🏗️ Production Deployment

1. Build the React frontend: `cd frontend && npm run build`
2. Serve the `dist/` folder via Express or a CDN (e.g., Vercel, Netlify)
3. Deploy the backend to Railway, Render, or a VPS
4. Set `CLIENT_ORIGIN` in backend `.env` to your live frontend URL
5. Set `VITE_API_BASE_URL` in frontend `.env` to your live backend URL
