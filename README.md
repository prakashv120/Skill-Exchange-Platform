# Skill Exchange Platform

A full-stack MERN (MongoDB, Express, React, Node.js) web application where users can offer skills and request to learn skills from others.

## Features (Phase 1)
- User Registration & Login (JWT Authentication)
- Profile Management (Skills offered, Skills wanted, Bio)
- Browse other users and search by skills
- Clean and modern UI using React, Tailwind CSS

## Prerequisites
- Node.js (v16+)
- MongoDB (running locally on mongodb://127.0.0.1:27017/skill-exchange OR an Atlas URI set in the server .env)

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Check the `.env` file. It is pre-configured with a local MongoDB URI and JWT Secret. Modify it if you're using MongoDB Atlas.
4. Start the server (runs on port 5000):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server (runs on port 3000):
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:3000`.

## Directory Structure
- `/client`: React frontend using Vite, Tailwind CSS, React Router, Context API, Axios.
- `/server`: Node.js backend using Express, Mongoose, JWT, bcryptjs, socket.io.
