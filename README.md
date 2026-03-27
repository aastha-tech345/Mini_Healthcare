# Hospital Patient Management System

A full-stack MERN application for managing hospital patients with role-based authentication.

## Project Structure

```
root/
├── backend/
│   ├── src/
│   │   ├── config/       # DB connection
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/   # Auth middleware
│   │   ├── models/       # Mongoose models
│   │   ├── routes/       # Express routes
│   │   ├── utils/        # Helper functions
│   │   └── index.js      # Entry point
│   ├── .env
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/   # Reusable UI components
    │   ├── context/      # Auth Context API
    │   ├── pages/        # Page components
    │   ├── routes/       # PrivateRoute guard
    │   ├── services/     # Axios API calls
    │   ├── App.js
    │   └── index.js
    ├── .env
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js >= 16
- MongoDB running locally (or a MongoDB Atlas URI)

---

### Backend Setup

```bash
cd backend
npm install
```

Edit `backend/.env` and set your values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/hospital_db
JWT_SECRET=your_secret_key
```

Start the server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

---

### Frontend Setup

```bash
cd frontend
npm install
```

Edit `frontend/.env` if your backend runs on a different port:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the React app:
```bash
npm start
```

The app will open at `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint              | Access   | Description          |
|--------|-----------------------|----------|----------------------|
| POST   | /api/auth/register    | Public   | Register a user      |
| POST   | /api/auth/login       | Public   | Login                |
| GET    | /api/auth/profile     | Private  | Get user profile     |
| GET    | /api/patients         | Private  | List all patients    |
| POST   | /api/patients         | Private  | Create a patient     |
| GET    | /api/patients/:id     | Private  | Get patient by ID    |
| PUT    | /api/patients/:id     | Private  | Update patient       |
| DELETE | /api/patients/:id     | Private  | Delete patient       |

## User Roles
- `admin` - Full access
- `doctor` - Manage patients
- `nurse` - Default role
