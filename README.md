# Contact Manager - MERN Stack

## Project Overview

A full-stack Contact Manager application developed as part of the Week 3 Web Development Internship at SYNTECXHUB.

## Features

- Create, read, update and delete contacts.
- Persistent storage using MongoDB.
- Name, phone and email validation.
- Optional email field.
- Delete confirmation.
- Cancel editing.
- Dynamic contact counter.
- Loading and saving indicators.
- Error handling.
- Responsive design.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Hooks (useState and useEffect)

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST API
- dotenv
- CORS

### Development Tools
- Git and GitHub
- GitHub Codespaces
- Chrome DevTools
- ESLint

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Lamahaidar2002/Syntecxhub_Contact_Manager.git
cd Syntecxhub_Contact_Manager
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create a .env file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
```

Configure MongoDB Atlas database access and IP permissions.

```bash
node index.js
```

The backend runs on port 5000.

### 3. Start the frontend

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on port 5173.

For GitHub Codespaces:

```bash
npm run dev -- --host 0.0.0.0
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/contacts | Retrieve contacts |
| POST | /api/contacts | Create contact |
| PUT | /api/contacts/:id | Update contact |
| DELETE | /api/contacts/:id | Delete contact |

## Contact Data Model

| Field | Type | Required |
|---|---|---|
| Name | String | Yes |
| Phone | String | Yes |
| Email | String | No |

## Testing

All 36 final manual tests and code verification checks passed.

- CRUD operations
- Database persistence
- Input validation
- Error handling
- Loading and saving states
- Responsive design
- ESLint
- Backend syntax verification
- Frontend production build

## Learning Outcomes

- MERN stack development
- React state management
- REST API development
- Asynchronous JavaScript
- MongoDB database operations
- Input validation
- Responsive web design
- Debugging and testing
- Git and GitHub version control

## Current Limitations

This application is intended for learning and local development.
Authentication, authorization, production deployment and comprehensive concurrent-operation testing are outside its current scope.

## Internship Details

- Organization: SYNTECXHUB
- Internship: Web Development
- Assignment: Week 3
- Project: Contact Manager

## Author

**Lama Haidar**

Computer Engineering Graduate

GitHub: https://github.com/Lamahaidar2002
