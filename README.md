# To-Do-Task-Web-Application
A simple full-stack To-Do web app built using React.js, Node.js (Express), and MySQL, fully containerized with Docker Compose. Users can add tasks with a title and description, view the latest 5 uncompleted tasks, and mark tasks as done.
Tech Stack
Frontend	React.js + Axios + CSS
Backend	Node.js + Express
Database	MySQL
Containerization	Docker & Docker Compose
1️ Clone Repository
git clone https://github.com/<your-username>/todo-app.git
cd todo-app

2️ Using Docker Compose
docker-compose up --build


This starts three containers:

frontend → React app (http://localhost:3000)
backend → Node.js API (http://localhost:8080)
db → MySQL database (localhost:3306)
Manual Setup (without Docker)
Backend Setup
cd todo-backend
npm install
node server.js

Frontend Setup
cd todo-frontend
npm install
npm start


Make sure your MySQL service is running and update .env in todo-backend.
API Endpoints
GET	/api/tasks	Retrieve latest 5 uncompleted tasks
POST	/api/tasks	Create new task
PUT	/api/tasks/:id/done	Mark task as completed

Environment Variables (todo-backend/.env)
PORT=8080
DB_HOST=db
DB_USER=root
DB_PASSWORD=root
DB_NAME=todo_app

Database Setup (Manual)

If you run MySQL manually, execute:

CREATE DATABASE todo_app;
USE todo_app;

CREATE TABLE task (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false
);