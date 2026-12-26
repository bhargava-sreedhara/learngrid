
# LearnGrid - Course Management System

A full-stack MERN application that helps an institute manage its courses, students and employees. Course and student records are stored in MongoDB, and employee records are stored in MySQL, so the project works with both a NoSQL and a relational database.

## Features

- Home page with project branding and navigation
- **Courses:** create, view, update and delete (CRUD)
- **Students:** create, view, update and delete (CRUD)
- **Employees:** create, view, update and delete (CRUD), stored in MySQL
- Server-side form validation using Mongoose schema rules
- Express APIs return the appropriate HTTP status codes and error messages
- The React frontend reads the API response status and shows the messages with React Toastify
- For updates, `matchedCount` and `modifiedCount` from the update result decide whether the API reports success, record not found, or no change

## Tech Stack

**Frontend**
- React
- React Router
- Axios
- React Toastify

**Backend**
- Node.js, Express.js
- MongoDB with Mongoose (courses and students)
- MySQL (employees)

## Screenshots

Add screenshots of the home page, the course list and the student form to a `screenshots` folder, then link them here:

![Home](screenshots/home.png)
![Courses](screenshots/courses.png)

## Project Structure

learngrid/
  client/    React frontend
  server/    Express API, MongoDB models and MySQL connection
  .gitignore

## Getting Started

### Prerequisites
- Node.js and npm
- A MongoDB database (local or MongoDB Atlas)
- A MySQL server

### 1. Clone the repository

git clone https://github.com/bhargava-sreedhara/learngrid.git

cd learngrid

### 2. Set up the databases

- MongoDB: create a database. Mongoose creates the collections on first use.
- MySQL: create a database and the employees table. If the repository includes a `schema.sql` file, run it. Otherwise create the table to match the fields used by the Employee API.

### 3. Set up the server

cd server

npm install

Create a `.env` file in the `server` folder. Use `.env.example` as a template, for example:

PORT=9001

MONGODB_URI=Mongo DB URI

DB_HOST=MySql Host

DB_USER=MySql User

DB_PASSWORD=MySql Password

DB_NAME=MySql DB Name

DB_PORT=MySql Port

Start the server:

npm start

( start set to be nodemon server.js )

### 4. Set up the client

cd ../client/cms
npm install
npm run dev

Make sure the server is running first.

## Author

**Bhargavarama Sreedhara**

Full Stack Developer (MERN, Laravel, Angular, MySQL)

## GitHub:
https://github.com/bhargava-sreedhara
