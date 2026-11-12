# Personal Portfolio Website

A full-stack personal portfolio built with **React**, **Node.js**, and **MongoDB**.

## Stack
- **Frontend**: React (Vite), Framer Motion, React Icons, React Scroll
- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **Email**: Nodemailer (SMTP)

## Project Structure
```
portfolio/
├── frontend/      # React app (Vite)
└── backend/       # Node.js + Express API
```

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### Backend
```bash
cd backend
npm install
# Edit .env with your MongoDB URI and email credentials
npm run dev
# Runs on http://localhost:5000
```

### Environment Variables

**backend/.env**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
CLIENT_URL=http://localhost:5173
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=your.email@gmail.com
```

## Features
- Animated Hero with typewriter effect
- About section with personal info
- Skills with animated progress bars
- Projects with category filtering
- Resume / Timeline section
- Contact form → saves to MongoDB + sends email notification + auto-reply
- SEO meta tags, ARIA labels, responsive design
