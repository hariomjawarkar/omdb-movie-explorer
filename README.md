OMDB Movie Explorer — Full-Stack Movie Search App (React + Vite & Node.js + Express)
A fast, modern, and fully responsive movie search application built using React + Vite on the frontend and Node.js + Express on the backend.
The app integrates with the OMDB API, supports caching, provides a clean UI with search, pagination, favorites, and follows scalable full-stack architecture.


Features

Frontend (React + Vite)

 Live movie search with instant results
 Grid UI for movie posters, titles, and year
Pagination for navigating large results
Favorites system using localStorage
Fully responsive design
Super-fast dev experience powered by Vite

Backend (Node.js + Express)

 REST API wrapper for OMDB
Caching layer 
Secure API key handling using .env
Clean folder + controller structure
 Error handling and optimized responses


 Tech Stack
Frontend: React, Vite, Axios
Backend: Node.js, Express, Axios
Tools: dotenv, CORS, Modern JavaScript ES6+

Installation & Running

Backend
cd backend
npm install
npm run dev


Frontend

cd frontend
npm install
npm run dev

API Endpoints


GET /api/search?query=batman&page=1   → Search movies
GET /api/movie/:id                     → Get movie details



Folder Structure

omdb-movie-explorer/
│
├── backend/        # Express server + API wrapper
└── frontend/       # React + Vite UI




Highlights

 Clean, structured, interview-ready project
Ideal for resume / coding challenge submissions
 Demonstrates full-stack architecture
 Implements caching for real performance gains
 Beautiful UI with modern component structure


ScreenShort

<img width="1366" height="768" alt="Screenshot (156)" src="https://github.com/user-attachments/assets/3ab66ce4-6f6f-4752-95d1-6604d5c44dd0" />

<img width="1366" height="768" alt="Screenshot (153)" src="https://github.com/user-attachments/assets/bc4aed4b-facc-4bfc-9324-7296031fae76" />

<img width="1366" height="768" alt="Screenshot (155)" src="https://github.com/user-attachments/assets/fbd8c795-b900-40d9-9f47-2147124d2791" />

<img width="1366" height="768" alt="Screenshot (154)" src="https://github.com/user-attachments/assets/caab67c3-69f2-4c3c-8f74-edcd6119138e" />

