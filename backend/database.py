from sqlalchemy import create_engine, Column, Integer, String, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

# Load .env file
load_dotenv()

# Use DATABASE_URL env var if available, else default local postgres wrapper
SQLALCHEMY_DATABASE_URL = os.environ.get(
    "DATABASE_URL", 
    "postgresql://postgres:Sindhu124680@localhost/cms_db"
)

# SQLite uses check_same_thread, PostgreSQL doesn't need it
if SQLALCHEMY_DATABASE_URL.startswith("sqlite"):
    engine = create_engine(
        SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
    )
else:
    engine = create_engine(SQLALCHEMY_DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)
    type = Column(String, index=True)
    desc = Column(String)
    location = Column(String)
    status = Column(String, default="Pending")
    student = Column(String)
    date = Column(String)
    image = Column(String, nullable=True)

class Infrastructure(Base):
    __tablename__ = "infrastructure"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    type = Column(String)
    status = Column(String)
    lastMaintained = Column(String)

# Create tables
Base.metadata.create_all(bind=engine)

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    password = Column(String)
    role = Column(String) # 'admin', 'student', 'maintenance'
    name = Column(String)
    grade = Column(String, nullable=True) # For students
    section = Column(String, nullable=True) # For students
    email = Column(String, nullable=True)
    department = Column(String, nullable=True) # For admins
    age = Column(Integer, nullable=True) # For maintenance
    last_login_date = Column(String, nullable=True)
    last_login_time = Column(String, nullable=True)

class LoginHistory(Base):
    __tablename__ = "login_history"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, index=True)
    role = Column(String)
    login_date = Column(String)
    login_time = Column(String)

class MaintenanceSchedule(Base):
    __tablename__ = "maintenance_schedules"
    id = Column(Integer, primary_key=True, index=True)
    description = Column(String)
    date = Column(String)
    time = Column(String)
    status = Column(String, default="Pending") # Pending, Completed
    assigned_to = Column(String, nullable=True) # Team name or person
    photo = Column(String, nullable=True)
    deadline_date = Column(String, nullable=True)
    deadline_time = Column(String, nullable=True)

class TransportRoute(Base):
    __tablename__ = "transport_routes"
    id = Column(Integer, primary_key=True, index=True)
    route_name = Column(String)
    bus_no = Column(String)
    driver_name = Column(String)
    driver_id = Column(String)
    timings = Column(String)
    stops = Column(String)
    photo = Column(Text, nullable=True)

class Visitor(Base):
    __tablename__ = "visitors"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    address = Column(String)
    time_in = Column(String)
    time_out = Column(String, nullable=True)
    signature = Column(String, nullable=True) # Placeholder for signature data
    date = Column(String)
    to_visit = Column(String, nullable=True)

class Transaction(Base):
    __tablename__ = "transactions"
    id = Column(Integer, primary_key=True, index=True)
    description = Column(String)
    amount = Column(Integer)
    type = Column(String) # Credit, Debit
    date = Column(String)

# Create tables again to include new models
Base.metadata.create_all(bind=engine)
