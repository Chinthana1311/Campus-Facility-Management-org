# Campus Facility Management

A full-stack web application for managing campus facilities, complaints, infrastructure, transport, and visitor management.

## Features

- **Student Dashboard**: Submit complaints, view infrastructure status
- **Admin Dashboard**: Manage complaints, infrastructure, maintenance, transport, visitors, and transactions
- **Authentication**: Login and registration system with role-based access (admin/student)
- **Complaint Management**: Submit and track complaints
- **Infrastructure Management**: Track classrooms, labs, and facilities
- **Maintenance Scheduling**: Schedule and track maintenance tasks
- **Transport Management**: Manage bus routes and schedules
- **Visitor Management**: Track visitors and check-in/check-out
- **Transaction Tracking**: Monitor financial transactions

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL
- **Styling**: CSS

## Prerequisites

- Node.js (v14+)
- Python (v3.8+)
- PostgreSQL (v12+)

## Setup Instructions

### 1. Database Setup

1. Install PostgreSQL if not already installed
2. Create a new database named `cms_db`:
   ```sql
   CREATE DATABASE cms_db;
   ```
3. The default connection string is: `postgresql://postgres:Sindhu124680@localhost/cms_db`
4. To change credentials, edit `backend/database.py`

### 2. Backend Setup

```bash
# Navigate to project directory
cd d:/Campus Facility Management-org

# Create virtual environment (optional)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install backend dependencies
pip install -r backend/requirements.txt

# Start the backend server
cd backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The backend will run at: http://localhost:8000
API documentation available at: http://localhost:8000/docs

### 3. Frontend Setup

```bash
# Open a new terminal

# Navigate to project directory
cd d:/Campus Facility Management-org

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run at: http://localhost:5173 (or next available port)

## Login Credentials

- **Admin Account**:
  - Username: `Admin321`
  - Password: `adminuser`

- **Student Account**:
  - Use the registration page to create a new student account

## Project Structure

```
campus-facility-management/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── database.py          # Database models and connection
│   ├── requirements.txt     # Python dependencies
│   └── setup_database.py   # Database setup script
├── src/
│   ├── components/          # React components
│   ├── context/             # React context (Auth, Data, Theme)
│   ├── pages/               # Page components
│   │   ├── admin/          # Admin dashboard pages
│   │   ├── maintenance/     # Maintenance pages
│   │   └── student/        # Student pages
│   ├── App.jsx              # Main app component
│   └── main.jsx            # Entry point
├── package.json             # Node dependencies
└── vite.config.js          # Vite configuration
```

## API Endpoints

- `POST /register` - Register new user
- `POST /token` - Login
- `GET /complaints` - Get all complaints
- `POST /complaints` - Create complaint
- `GET /infrastructure` - Get all infrastructure
- `POST /infrastructure` - Add infrastructure
- `GET /maintenance` - Get maintenance schedules
- `POST /maintenance` - Create maintenance task
- `GET /transport` - Get transport routes
- `GET /visitors` - Get visitors
- `GET /transactions` - Get transactions

## License

MIT

