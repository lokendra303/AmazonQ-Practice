# Inventory Management System

A full-stack application with Node.js backend and React frontend.

## Project Structure

```
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── UserForm.js
│   │   │   └── UserList.js
│   │   ├── pages/          # Page components
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   ├── styles/         # CSS files
│   │   │   └── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── server/                 # Node.js backend
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── routes/
    │   └── services/
    └── package.json
```

## Setup Instructions

### Backend Setup
1. Navigate to server directory: `cd server`
2. Install dependencies: `npm install`
3. Start server: `npm run dev`
4. Server runs on http://localhost:3001

### Frontend Setup
1. Navigate to client directory: `cd client`
2. Install dependencies: `npm install`
3. Start development server: `npm start`
4. Frontend runs on http://localhost:3000

## Demo Credentials
- Email: admin@test.com
- Password: admin123

## Features
- User authentication
- CRUD operations for users
- Responsive design
- Protected routes