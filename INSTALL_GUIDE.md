# NEXUS Industrial OS - Installation Guide

## Prerequisites
- Node.js (v18+)
- Python 3.10+
- MongoDB (Optional, falls back to mock data if unavailable)

## 1. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd C:\Users\Dell\Desktop\ABB\backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env` and adjust as needed.
4. Start the server:
   ```bash
   npm run dev
   ```
   *The backend runs on http://localhost:4000*

## 2. AI Layer Setup
1. Open a new terminal and navigate to the AI layer directory:
   ```bash
   cd C:\Users\Dell\Desktop\ABB\ai-layer
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env`.
4. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
   *The AI Layer runs on http://localhost:8000*

## 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd C:\Users\Dell\Desktop\ABB\frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env`.
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend runs on http://localhost:5173 (or as indicated by Vite).*

## Production Build
To build the frontend for production:
```bash
cd C:\Users\Dell\Desktop\ABB\frontend
npm run build
```
The backend is already configured to serve the `dist` folder statically if it exists. Start the backend `node server.js` to serve both API and frontend on port 4000.
