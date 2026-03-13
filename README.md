# Notebook (MERN)

An online notebook app where anyone can create notes instantly **without login**.

## Features
- Create, edit, pin, recolor, and delete notes
- Auto-save edits
- Responsive UI with smooth animations (Framer Motion)
- Express + MongoDB REST API

## Tech Stack
- **Frontend:** React + Vite + Framer Motion
- **Backend:** Node.js + Express + Mongoose
- **Database:** MongoDB

## Run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a server env file:
   ```bash
   cp server/.env.example server/.env
   ```
3. Start MongoDB locally.
4. Run app:
   ```bash
   npm run dev
   ```

Frontend: http://localhost:5173  
Backend: http://localhost:5000
