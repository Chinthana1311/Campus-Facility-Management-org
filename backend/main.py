from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
import backend.database as models

app = FastAPI()



app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = models.SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Pydantic Models
class ComplaintBase(BaseModel):
    type: str
    desc: str
    location: str
    student: str
    date: str
    image: Optional[str] = None

class ComplaintCreate(ComplaintBase):
    pass

class ComplaintUpdate(BaseModel):
    status: str

class Complaint(ComplaintBase):
    id: int
    status: str

    class Config:
        orm_mode = True

class InfrastructureBase(BaseModel):
    name: str
    type: str
    status: str
    lastMaintained: str

class InfrastructureCreate(InfrastructureBase):
    pass

class Infrastructure(InfrastructureBase):
    id: int

    class Config:
        orm_mode = True

class UserLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    username: str
    role: str
    name: str

# Auth Endpoints
@app.post("/token", response_model=Token)
def login(user: UserLogin):
    if user.username == 'Admin321' and user.password == 'adminuser':
        return {"username": user.username, "role": "admin", "name": "Administrator"}
    elif user.username.lower() == 'student' and user.password.lower() == 'student':
        return {"username": user.username, "role": "student", "name": "Student User"}
    raise HTTPException(status_code=400, detail="Incorrect username or password")

# Complaint Endpoints
@app.get("/complaints", response_model=List[Complaint])
def read_complaints(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    complaints = db.query(models.Complaint).offset(skip).limit(limit).all()
    return complaints

@app.post("/complaints", response_model=Complaint)
def create_complaint(complaint: ComplaintCreate, db: Session = Depends(get_db)):
    db_complaint = models.Complaint(**complaint.dict())
    db.add(db_complaint)
    db.commit()
    db.refresh(db_complaint)
    return db_complaint

@app.put("/complaints/{complaint_id}", response_model=Complaint)
def update_complaint_status(complaint_id: int, status_update: ComplaintUpdate, db: Session = Depends(get_db)):
    db_complaint = db.query(models.Complaint).filter(models.Complaint.id == complaint_id).first()
    if db_complaint is None:
        raise HTTPException(status_code=404, detail="Complaint not found")
    db_complaint.status = status_update.status
    db.commit()
    db.refresh(db_complaint)
    return db_complaint

# Infrastructure Endpoints
@app.get("/infrastructure", response_model=List[Infrastructure])
def read_infrastructure(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    infra = db.query(models.Infrastructure).offset(skip).limit(limit).all()
    return infra

@app.post("/infrastructure", response_model=Infrastructure)
def create_infrastructure(infra: InfrastructureCreate, db: Session = Depends(get_db)):
    db_infra = models.Infrastructure(**infra.dict())
    db.add(db_infra)
    db.commit()
    db.refresh(db_infra)
    return db_infra
