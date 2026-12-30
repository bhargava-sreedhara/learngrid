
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

### Home
<img src="screenshots/learngrid-home.png" alt="LearnGrid Home" width="750" />

### Drop Down Menu
<img src="screenshots/drow-down-menu.png" alt="Drop Down Menu" width="750" />

### Courses Crud View
<img src="screenshots/courses-crud.png" alt="Courses Crud View" width="750" />

### Add Course View
<img src="screenshots/add-course-view.png" alt="Add Course View" width="750" />

### Employees Crud View
<img src="screenshots/employees-crud.png" alt="Employees Crud View" width="750" />


## Project Structure

```
learngrid/
  client/    React frontend
  server/    Express API, MongoDB models and MySQL connection
  .gitignore
```
## Getting Started

### Prerequisites
- Node.js and npm
- A MongoDB database (local or MongoDB Atlas)
- A MySQL server

### 1. Clone the repository

```bash
git clone https://github.com/bhargava-sreedhara/learngrid.git

cd learngrid
```

### 2. Set up the databases

- MongoDB: Create a database. Mongoose creates the collections on first use.
- MySQL: Create a mysql database named cms.The repository includes a `schema.sql` file, run it. 

### 3. Set up the server

cd server

npm install

Create a `.env` file in the `server` folder. Use `.env.example` as a template, for example:

```env
PORT=9001

MONGODB_URI=Mongo DB URI

DB_HOST=MySql Host

DB_USER=MySql User

DB_PASSWORD=MySql Password

DB_NAME=MySql DB Name

DB_PORT=MySql Port
```

Start the server (the `start` script runs `nodemon server.js`):

```bash
npm start
```

### 4. Set up the client

```bash
cd ../client/cms
npm install
npm run dev
```

The client expects the API at the URL configured in the project (`VITE_BASE_API_URL`), so make sure the server is running.

## Author

**Bhargavarama Sreedhara**

Full Stack Developer (MERN, Laravel, Angular, MySQL)

## GitHub:
https://github.com/bhargava-sreedhara
