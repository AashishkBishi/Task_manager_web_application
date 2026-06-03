# Django React Project Management System

A full-stack project management application built with Django REST Framework and React. The goal of this project is to provide a simple way to manage projects, assign managers and employees, and perform all project-related operations through an easy-to-use interface.

## About the Project

This application combines a Django REST API with a React frontend to create a complete project management solution. Users can create projects, update project details, assign team members, and manage records through a responsive web interface.

The frontend communicates with the backend using REST APIs, making the application modular and easy to extend.

## Features

* Create, update, view, and delete projects
* Assign project managers to projects
* Assign multiple employees to a project
* Search and sort project records
* Form validation for better user experience
* Responsive user interface built with Material UI
* RESTful API powered by Django REST Framework

## Technologies Used

### Backend

* Python
* Django
* Django REST Framework
* SQLite
* django-cors-headers

### Frontend

* React (Vite)
* Material UI (MUI)
* Axios
* React Router
* React Hook Form
* Material React Table

## Project Structure

```text
django-react-project/
├── Backend/
│   ├── api/
│   ├── crud/
│   ├── manage.py
│   └── db.sqlite3
│
├── frontend/
│   ├── src/
│   │   ├── component/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

### Backend Setup

Move to the backend directory:

```bash
cd Backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it:

Windows:

```bash
venv\Scripts\activate
```

Linux/macOS:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Apply migrations:

```bash
python manage.py migrate
```

Run the server:

```bash
python manage.py runserver
```

The backend will start at:

```text
http://127.0.0.1:8000/
```

## Frontend Setup

Move to the frontend directory:

```bash
cd frontend
```

Install packages:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will run on:

```text
http://localhost:3000/
```

## API Endpoints

| Method | Endpoint             | Description          |
| ------ | -------------------- | -------------------- |
| GET    | /api/project/        | Get all projects     |
| POST   | /api/project/        | Create a project     |
| GET    | /api/project/{id}/   | Get project details  |
| PUT    | /api/project/{id}/   | Update a project     |
| DELETE | /api/project/{id}/   | Delete a project     |
| GET    | /api/projectmanager/ | Get project managers |
| GET    | /api/employees/      | Get employees        |

## What I Learned

While building this project, I gained hands-on experience with:

* Building REST APIs using Django REST Framework
* Creating reusable React components
* Managing forms and validation
* Integrating frontend and backend applications
* Working with CRUD operations
* Using Material UI to build modern interfaces

## Future Improvements

* User authentication and authorization
* Role-based access control
* Project status tracking
* Dashboard with analytics and charts
* PostgreSQL integration
* File upload support for project documents

