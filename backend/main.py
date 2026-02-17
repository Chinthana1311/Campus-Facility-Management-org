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
    name: str # e.g., "Class 10-A", "Chemistry Lab 1"
    type: str # "Classroom", "Lab"
    status: str # "Active", "Maintenance"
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

class UserRegister(BaseModel):
    username: str
    password: str
    name: str
    role: str = "student"
    grade: Optional[str] = None
    section: Optional[str] = None
    email: Optional[str] = None

class Token(BaseModel):
    username: str
    role: str
    name: str

class MaintenanceBase(BaseModel):
    description: str
    date: str
    time: str
    assigned_to: Optional[str] = None

class MaintenanceCreate(MaintenanceBase):
    pass

class Maintenance(MaintenanceBase):
    id: int
    status: str

    class Config:
        orm_mode = True

class TransportBase(BaseModel):
    route_name: str
    bus_no: str
    driver_name: str
    driver_id: str
    timings: str
    stops: str

class TransportCreate(TransportBase):
    pass

class Transport(TransportBase):
    id: int

    class Config:
        orm_mode = True

class VisitorBase(BaseModel):
    name: str
    address: str
    time_in: str
    date: str

class VisitorCreate(VisitorBase):
    pass

class Visitor(VisitorBase):
    id: int
    time_out: Optional[str] = None
    signature: Optional[str] = None

    class Config:
        orm_mode = True

class TransactionBase(BaseModel):
    description: str
    amount: int
    type: str
    date: str

class TransactionCreate(TransactionBase):
    pass

class Transaction(TransactionBase):
    id: int

    class Config:
        orm_mode = True

# Auth Endpoints
@app.post("/register", response_model=Token)
def register(user: UserRegister, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    
    new_user = models.User(
        username=user.username,
        password=user.password, # In real app, hash this!
        role=user.role,
        name=user.name,
        grade=user.grade,
        section=user.section,
        email=user.email
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"username": new_user.username, "role": new_user.role, "name": new_user.name}

@app.post("/token", response_model=Token)
def login(user: UserLogin, db: Session = Depends(get_db)):
    # Check for hardcoded admin first
    if user.username == 'Admin321' and user.password == 'adminuser':
        return {"username": user.username, "role": "admin", "name": "Administrator"}
    
    # Check DB
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user and db_user.password == user.password:
        return {"username": db_user.username, "role": db_user.role, "name": db_user.name}
        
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

# Maintenance Endpoints
@app.get("/maintenance", response_model=List[Maintenance])
def read_maintenance(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = db.query(models.MaintenanceSchedule).offset(skip).limit(limit).all()
    return items

@app.post("/maintenance", response_model=Maintenance)
def create_maintenance(item: MaintenanceCreate, db: Session = Depends(get_db)):
    db_item = models.MaintenanceSchedule(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@app.put("/maintenance/{item_id}", response_model=Maintenance)
def update_maintenance(item_id: int, status_update: ComplaintUpdate, db: Session = Depends(get_db)): # Reusing ComplaintUpdate for status
    db_item = db.query(models.MaintenanceSchedule).filter(models.MaintenanceSchedule.id == item_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    db_item.status = status_update.status
    db.commit()
    db.refresh(db_item)
    return db_item

# Transport Endpoints
@app.get("/transport", response_model=List[Transport])
def read_transport(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = db.query(models.TransportRoute).offset(skip).limit(limit).all()
    return items

@app.post("/transport", response_model=Transport)
def create_transport(item: TransportCreate, db: Session = Depends(get_db)):
    db_item = models.TransportRoute(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

# Security/Visitor Endpoints
@app.get("/visitors", response_model=List[Visitor])
def read_visitors(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = db.query(models.Visitor).offset(skip).limit(limit).all()
    return items

@app.post("/visitors", response_model=Visitor)
def create_visitor(item: VisitorCreate, db: Session = Depends(get_db)):
    db_item = models.Visitor(**item.dict())
    db_item.status = "In" # Set status or just rely on time_out being null
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@app.put("/visitors/{visitor_id}/checkout", response_model=Visitor)
def checkout_visitor(visitor_id: int, time_out: str , db: Session = Depends(get_db)):
    db_item = db.query(models.Visitor).filter(models.Visitor.id == visitor_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Visitor not found")
    db_item.time_out = time_out
    db.commit()
    db.refresh(db_item)
    return db_item

# Transactions Endpoints
@app.get("/transactions", response_model=List[Transaction])
def read_transactions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = db.query(models.Transaction).offset(skip).limit(limit).all()
    return items

@app.post("/transactions", response_model=Transaction)
def create_transaction(item: TransactionCreate, db: Session = Depends(get_db)):
    db_item = models.Transaction(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item
