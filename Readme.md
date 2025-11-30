# MongoDB Native Package Phase-1 - Student Management System

A Node.js MVC web application for managing student records with CRUD operations using MongoDB native package and EJS templates.

## Features

- Create, Read, Update, and Delete student records
- RESTful API endpoints for student management
- Web UI for interacting with student data
- MongoDB integration for data persistence
- Responsive EJS templates for rendering views

## Tech Stack

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web framework for Node.js
- **MongoDB** - NoSQL database for data storage
- **EJS** - Embedded JavaScript templating engine
- **Nodemon** - Development server with auto-restart

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- npm (comes with Node.js)


## API Endpoints

### Web UI Routes

- `GET /ui` - Display all students in a table format
- `GET /api/add` - Show form to add a new student
- `GET /ui/student/:id` - Show form to update a student by ID
- `GET /ui/delete/:id` - Delete a student by ID

### API Routes

- `GET /students` - Get all students (JSON response)
- `POST /api/submit` - Submit form data to create a new student
- `POST /add-student-api` - Create a new student via API
- `DELETE /delete/:id` - Delete a student by ID

## Project Structure

```
mvc-project/
├── controller/          # Route controllers
├── db/                  # Database connection files
├── model/               # Data models
├── views/               # EJS templates
│   ├── add-student.ejs   # Form to add new student
│   ├── students.ejs      # Display all students
│   ├── update-student.ejs # Form to update student
│   └── form.ejs          # Generic form template
├── index.js             # Application entry point
├── package.json         # Project dependencies and scripts
└── .gitignore           # Git ignore file
```

## Key Components

### index.js

The main application file that sets up:

- Express server configuration
- MongoDB connection using native driver
- Middleware for parsing URL-encoded and JSON data
- EJS view engine setup
- Route handlers for all CRUD operations

### Views

EJS templates for rendering HTML:

- **students.ejs**: Displays student data in a table with update/delete options
- **add-student.ejs**: Form for adding new students
- **update-student.ejs**: Form for updating existing student information

## MongoDB Schema

Students collection contains documents with:

- `_id`: ObjectId (automatically generated)
- `name`: String
- `age`: Number
- `city`: String


Ishant Yadav
