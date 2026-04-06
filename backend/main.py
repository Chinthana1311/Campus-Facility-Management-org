from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
import database as models
from datetime import datetime
import random
import smtplib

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

class LoginHistoryModel(BaseModel):
    id: int
    username: str
    role: str
    login_date: str
    login_time: str

    class Config:
        orm_mode = True

class UserLogin(BaseModel):
    username: str
    password: str
    expected_role: Optional[str] = None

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
    grade: Optional[str] = None
    section: Optional[str] = None

class MaintenanceBase(BaseModel):
    description: str
    date: str
    time: str
    assigned_to: Optional[str] = None
    deadline_date: Optional[str] = None
    deadline_time: Optional[str] = None

class MaintenanceCreate(MaintenanceBase):
    pass

class MaintenanceUpdate(BaseModel):
    status: str
    photo: Optional[str] = None

class Maintenance(MaintenanceBase):
    id: int
    status: str
    photo: Optional[str] = None

    class Config:
        orm_mode = True

class MaintenanceReschedule(BaseModel):
    date: str
    time: str
    deadline_date: Optional[str] = None
    deadline_time: Optional[str] = None

class TransportBase(BaseModel):
    route_name: str
    bus_no: str
    driver_name: str
    driver_id: str
    timings: str
    stops: str
    photo: Optional[str] = None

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
    to_visit: Optional[str] = None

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

# In-memory store for OTP simulation
otp_store = {}

# Profile Update Model
class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    grade: Optional[str] = None
    section: Optional[str] = None
    department: Optional[str] = None
    age: Optional[int] = None

class AdminPasswordUpdate(BaseModel):
    username: str
    new_password: str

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

@app.post("/token")
def login(user: UserLogin, db: Session = Depends(get_db)):
    now = datetime.now()
    current_date = now.strftime("%Y-%m-%d")
    current_time = now.strftime("%H:%M:%S")

    # Check DB first
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    
    # Handle hardcoded admin if not in DB
    if not db_user and user.username == 'Admin321' and user.password == 'adminuser':
        db_user = models.User(
            username='Admin321', 
            password='adminuser', 
            role='admin', 
            name='Administrator',
            department='Administration'
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)

    if db_user and db_user.password == user.password:
        if user.expected_role and db_user.role != user.expected_role:
             raise HTTPException(status_code=403, detail="Unauthorized portal access for this role")
             
        # Update user last login
        db_user.last_login_date = current_date
        db_user.last_login_time = current_time
        
        # Insert Login History
        history_entry = models.LoginHistory(
            username=db_user.username,
            role=db_user.role,
            login_date=current_date,
            login_time=current_time
        )
        db.add(history_entry)
        db.commit()
        
        return {
            "username": db_user.username, 
            "role": db_user.role, 
            "name": db_user.name, 
            "grade": db_user.grade, 
            "section": db_user.section,
            "department": db_user.department,
            "age": db_user.age
        }
        
    raise HTTPException(status_code=400, detail="Incorrect username or password")

@app.get("/users/role/{role}")
def read_users_by_role(role: str, db: Session = Depends(get_db)):
    users = db.query(models.User).filter(models.User.role == role).all()
    user_list = []
    for u in users:
        user_list.append({
            "username": u.username,
            "name": u.name,
            "role": u.role,
            "age": u.age,
            "last_login_date": u.last_login_date,
            "last_login_time": u.last_login_time
        })
    return user_list

@app.get("/users")
def get_all_users(db: Session = Depends(get_db)):
    users = db.query(models.User).all()
    user_list = []
    for u in users:
        user_list.append({
            "username": u.username,
            "name": u.name,
            "role": u.role,
            "department": u.department,
            "grade": u.grade,
            "section": u.section,
            "age": u.age,
            "last_login_date": u.last_login_date,
            "last_login_time": u.last_login_time
        })
    return user_list

@app.delete("/users/{username}")
def delete_user(username: str, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == username).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    db.delete(db_user)
    db.commit()
    return {"message": "User deleted"}

@app.get("/login-history", response_model=List[LoginHistoryModel])
def get_login_history(db: Session = Depends(get_db)):
    return db.query(models.LoginHistory).order_by(models.LoginHistory.id.desc()).all()

@app.delete("/login-history/{history_id}")
def delete_login_history(history_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.LoginHistory).filter(models.LoginHistory.id == history_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Login history not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Login history deleted"}

class OTPRequest(BaseModel):
    email: str

class OTPVerify(BaseModel):
    email: str
    otp: str

class SetPassword(BaseModel):
    email: str
    password: str

@app.post("/maintenance/request-otp")
def request_otp(data: OTPRequest):
    # Generate OTP
    otp = str(random.randint(100000, 999999))
    otp_store[data.email] = otp
    
    # Send email
    try:
        sender = "chinthana10ap@gmail.com"
        password = "cmap tuyt pjja rfnr"
        receiver = data.email
        message = f"Subject: OTP Verification\n\nYour OTP is {otp}"

        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(sender, password)
        server.sendmail(sender, receiver, message)
        server.quit()
        print(f"\n[{datetime.now()}] REAL EMAIL SENT to {data.email}: OTP is {otp}\n")
    except Exception as e:
        print(f"\n[{datetime.now()}] FAILED TO SEND EMAIL: {e}\n")
        raise HTTPException(status_code=500, detail="Failed to send OTP email")

    return {"message": "OTP sent to email", "otp": otp} # Returning it here still for debug fallback

@app.post("/maintenance/verify-otp")
def verify_otp(data: OTPVerify):
    if otp_store.get(data.email) == data.otp:
        return {"success": True, "message": "OTP verified"}
    raise HTTPException(status_code=400, detail="Invalid OTP")

@app.post("/register/request-otp")
def req_register_otp(data: OTPRequest):
    # Generate OTP
    otp = str(random.randint(100000, 999999))
    otp_store[data.email] = otp
    
    # Send email
    try:
        sender = "chinthana10ap@gmail.com"
        password = "cmap tuyt pjja rfnr"
        receiver = data.email
        message = f"Subject: Registration OTP\n\nYour OTP for registration is {otp}"

        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(sender, password)
        server.sendmail(sender, receiver, message)
        server.quit()
        print(f"\n[{datetime.now()}] REG EMAIL SENT to {data.email}: OTP is {otp}\n")
    except Exception as e:
        print(f"\n[{datetime.now()}] FAILED TO SEND REG EMAIL: {e}\n")
        raise HTTPException(status_code=500, detail="Failed to send OTP email")

    return {"message": "OTP sent to email", "otp": otp}

@app.post("/register/verify-otp")
def verify_register_otp(data: OTPVerify):
    if otp_store.get(data.email) == data.otp:
        return {"success": True, "message": "OTP verified"}
    raise HTTPException(status_code=400, detail="Invalid OTP")

class ForgotPasswordReset(BaseModel):
    email: str
    otp: str
    new_password: str

@app.post("/forgot-password/request-otp")
def req_forgot_pass_otp(data: OTPRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == data.email).first()
    # If not found by email, try username (in case they typed username in the email field)
    if not user:
        user = db.query(models.User).filter(models.User.username == data.email).first()
        
    if not user:
        raise HTTPException(status_code=404, detail="User with this email/username not found")
    
    # We will send OTP to the user's email if it exists, otherwise we'll just simulate it for demo.
    email_to_send = user.email if user.email else data.email
    
    otp = str(random.randint(100000, 999999))
    otp_store[email_to_send] = otp
    
    try:
        sender = "chinthana10ap@gmail.com"
        password = "cmap tuyt pjja rfnr"
        receiver = email_to_send
        message = f"Subject: Password Reset OTP\n\nYour OTP to reset password is {otp}"

        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(sender, password)
        server.sendmail(sender, receiver, message)
        server.quit()
        print(f"\n[{datetime.now()}] RESET EMAIL SENT to {email_to_send}: OTP is {otp}\n")
    except Exception as e:
        print(f"\n[{datetime.now()}] FAILED TO SEND EMAIL: {e}\n")
        # Don't fail the API call if it's just a demo lacking internet, but ideally you should.
        pass

    return {"message": "OTP sent to your email", "otp": otp, "actual_email": email_to_send} # Passing email back for the verify step

@app.post("/forgot-password/reset")
def reset_password(data: ForgotPasswordReset, db: Session = Depends(get_db)):
    if otp_store.get(data.email) != data.otp:
        raise HTTPException(status_code=400, detail="Invalid OTP")
        
    user = db.query(models.User).filter(models.User.email == data.email).first()
    if not user:
        user = db.query(models.User).filter(models.User.username == data.email).first()
        
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    user.password = data.new_password
    db.commit()
    return {"success": True, "message": "Password reset successfully"}

@app.post("/maintenance/set-password")
def set_maintenance_password(data: SetPassword, db: Session = Depends(get_db)):
    # Check if user exists
    db_user = db.query(models.User).filter(models.User.username == data.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="User already registered")
        
    new_user = models.User(
        username=data.email,
        email=data.email,
        password=data.password,
        role="maintenance",
        name=data.email.split('@')[0]
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"success": True, "username": new_user.username}

@app.get("/admin/login-info")
def get_login_info(db: Session = Depends(get_db)):
    users = db.query(models.User).filter(models.User.role.in_(['student', 'maintenance'])).all()
    result = []
    for u in users:
        result.append({
            "username": u.username,
            "role": u.role,
            "name": u.name,
            "last_login_date": u.last_login_date,
            "last_login_time": u.last_login_time
        })
    return result

@app.post("/admin/update-password")
def admin_update_password(data: AdminPasswordUpdate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == data.username).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    db_user.password = data.new_password
    db.commit()
    return {"success": True, "message": "Password updated successfully"}

@app.put("/user/profile/{username}")
def update_profile(username: str, profile: ProfileUpdate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == username).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    if profile.name is not None:
        db_user.name = profile.name
    if profile.grade is not None:
        db_user.grade = profile.grade
    if profile.section is not None:
        db_user.section = profile.section
    if profile.department is not None:
        db_user.department = profile.department
    if profile.age is not None:
        db_user.age = profile.age
        
    db.commit()
    db.refresh(db_user)
    
    return {
        "username": db_user.username, 
        "name": db_user.name, 
        "role": db_user.role,
        "grade": db_user.grade,
        "section": db_user.section,
        "department": db_user.department,
        "age": db_user.age
    }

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

@app.delete("/complaints/{complaint_id}")
def delete_complaint(complaint_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.Complaint).filter(models.Complaint.id == complaint_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Complaint not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Complaint deleted"}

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

@app.put("/infrastructure/{item_id}", response_model=Infrastructure)
def update_infrastructure(item_id: int, infra: InfrastructureCreate, db: Session = Depends(get_db)):
    db_infra = db.query(models.Infrastructure).filter(models.Infrastructure.id == item_id).first()
    if db_infra is None:
        raise HTTPException(status_code=404, detail="Infrastructure not found")
    for key, value in infra.dict().items():
        setattr(db_infra, key, value)
    db.commit()
    db.refresh(db_infra)
    return db_infra

@app.delete("/infrastructure/{item_id}")
def delete_infrastructure(item_id: int, db: Session = Depends(get_db)):
    db_infra = db.query(models.Infrastructure).filter(models.Infrastructure.id == item_id).first()
    if db_infra is None:
        raise HTTPException(status_code=404, detail="Infrastructure not found")
    db.delete(db_infra)
    db.commit()
    return {"message": "Infrastructure deleted"}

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
def update_maintenance(item_id: int, status_update: MaintenanceUpdate, db: Session = Depends(get_db)): # Reusing MaintenanceUpdate for status and photo
    db_item = db.query(models.MaintenanceSchedule).filter(models.MaintenanceSchedule.id == item_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    db_item.status = status_update.status
    if status_update.photo is not None:
        db_item.photo = status_update.photo
    db.commit()
    db.refresh(db_item)
    return db_item

@app.put("/maintenance/{item_id}/reschedule", response_model=Maintenance)
def reschedule_maintenance(item_id: int, schedule: MaintenanceReschedule, db: Session = Depends(get_db)):
    db_item = db.query(models.MaintenanceSchedule).filter(models.MaintenanceSchedule.id == item_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    db_item.date = schedule.date
    db_item.time = schedule.time
    db_item.deadline_date = schedule.deadline_date
    db_item.deadline_time = schedule.deadline_time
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

@app.put("/transport/{item_id}", response_model=Transport)
def update_transport(item_id: int, item: TransportCreate, db: Session = Depends(get_db)):
    db_item = db.query(models.TransportRoute).filter(models.TransportRoute.id == item_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Route not found")
    for key, value in item.dict().items():
        setattr(db_item, key, value)
    db.commit()
    db.refresh(db_item)
    return db_item

@app.delete("/transport/{item_id}")
def delete_transport(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.TransportRoute).filter(models.TransportRoute.id == item_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Route not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Route deleted"}

# Security/Visitor Endpoints
@app.get("/visitors", response_model=List[Visitor])
def read_visitors(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    items = db.query(models.Visitor).offset(skip).limit(limit).all()
    return items

@app.post("/visitors", response_model=Visitor)
def create_visitor(item: VisitorCreate, db: Session = Depends(get_db)):
    db_item = models.Visitor(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@app.put("/visitors/{visitor_id}", response_model=Visitor)
def update_visitor(visitor_id: int, item: VisitorCreate, db: Session = Depends(get_db)):
    db_item = db.query(models.Visitor).filter(models.Visitor.id == visitor_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Visitor not found")
    for key, value in item.dict().items():
        setattr(db_item, key, value)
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

@app.delete("/visitors/{visitor_id}")
def delete_visitor(visitor_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.Visitor).filter(models.Visitor.id == visitor_id).first()
    if db_item is None:
        raise HTTPException(status_code=404, detail="Visitor not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Visitor deleted successfully"}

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
