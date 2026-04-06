from database import SessionLocal, User, Infrastructure, Complaint, MaintenanceSchedule, TransportRoute, Visitor, Transaction
from datetime import datetime, timedelta
import random

db = SessionLocal()

# Add sample Users
users_data = [
    {"username": "Admin321", "password": "adminuser", "role": "admin", "name": "Administrator", "department": "Management"},
    {"username": "john_doe", "password": "student123", "role": "student", "name": "John Doe", "grade": "10", "section": "A", "email": "john@school.com"},
    {"username": "jane_smith", "password": "student123", "role": "student", "name": "Jane Smith", "grade": "10", "section": "B", "email": "jane@school.com"},
    {"username": "bob_wilson", "password": "student123", "role": "student", "name": "Bob Wilson", "grade": "11", "section": "A", "email": "bob@school.com"},
    {"username": "alice_brown", "password": "student123", "role": "student", "name": "Alice Brown", "grade": "9", "section": "C", "email": "alice@school.com"},
    {"username": "maintenance1", "password": "maintain123", "role": "maintenance", "name": "Mike Johnson", "department": "Maintenance", "age": 35},
    {"username": "maintenance2", "password": "maintain123", "role": "maintenance", "name": "Sarah Davis", "department": "Maintenance", "age": 28},
]

for user_data in users_data:
    existing = db.query(User).filter(User.username == user_data["username"]).first()
    if not existing:
        user = User(**user_data)
        db.add(user)

# Add sample Infrastructure
infra_data = [
    {"name": "Class 10-A", "type": "Classroom", "status": "Active", "lastMaintained": "2024-01-15"},
    {"name": "Class 10-B", "type": "Classroom", "status": "Active", "lastMaintained": "2024-01-15"},
    {"name": "Chemistry Lab 1", "type": "Lab", "status": "Active", "lastMaintained": "2024-02-01"},
    {"name": "Physics Lab 1", "type": "Lab", "status": "Maintenance", "lastMaintained": "2023-12-10"},
    {"name": "Computer Lab 1", "type": "Lab", "status": "Active", "lastMaintained": "2024-01-20"},
    {"name": "Computer Lab 2", "type": "Lab", "status": "Active", "lastMaintained": "2024-01-20"},
    {"name": "Library", "type": "Library", "status": "Active", "lastMaintained": "2024-02-05"},
    {"name": "Auditorium", "type": "Hall", "status": "Active", "lastMaintained": "2024-01-10"},
    {"name": "Cafeteria", "type": "Cafeteria", "status": "Active", "lastMaintained": "2024-02-01"},
    {"name": "Gymnasium", "type": "Gym", "status": "Active", "lastMaintained": "2024-01-25"},
    {"name": "Principal Office", "type": "Office", "status": "Active", "lastMaintained": "2024-02-10"},
    {"name": "Staff Room", "type": "Staff Room", "status": "Active", "lastMaintained": "2024-02-08"},
    {"name": "Washroom Block 1", "type": "Washroom", "status": "Active", "lastMaintained": "2024-02-02"},
    {"name": "Washroom Block 2", "type": "Washroom", "status": "Maintenance", "lastMaintained": "2024-01-05"},
    {"name": "Sports Ground", "type": "Ground", "status": "Active", "lastMaintained": "2024-01-30"},
]

for infra in infra_data:
    existing = db.query(Infrastructure).filter(Infrastructure.name == infra["name"]).first()
    if not existing:
        db_infra = Infrastructure(**infra)
        db.add(db_infra)

# Add sample Complaints
complaint_types = ["Electrical", "Plumbing", "Furniture", "Cleaning", "Security", "Equipment"]
locations = ["Class 10-A", "Class 10-B", "Chemistry Lab 1", "Library", "Cafeteria", "Gymnasium", "Washroom Block 1"]
students = ["John Doe", "Jane Smith", "Bob Wilson", "Alice Brown", "Charlie Davis", "Emma Evans"]

for i in range(20):
    complaint = Complaint(
        type=random.choice(complaint_types),
        desc=f"Issue requiring attention - Item {i+1}",
        location=random.choice(locations),
        student=random.choice(students),
        date=(datetime.now() - timedelta(days=random.randint(1, 30))).strftime("%Y-%m-%d"),
        status=random.choice(["Pending", "In Progress", "Resolved"])
    )
    db.add(complaint)

# Add sample Maintenance Schedules
maintenance_descriptions = [
    "AC filter cleaning",
    "Electrical wiring check",
    "Plumbing inspection",
    "Fire extinguisher check",
    "Furniture repair",
    "Floor polishing",
    "Window glass replacement",
    "Light fixture maintenance",
    "Security camera check",
    "Lift maintenance"
]

for i in range(15):
    schedule = MaintenanceSchedule(
        description=random.choice(maintenance_descriptions),
        date=(datetime.now() + timedelta(days=random.randint(1, 60))).strftime("%Y-%m-%d"),
        time=f"{random.randint(8, 16)}:00",
        status=random.choice(["Pending", "Completed"]),
        assigned_to=random.choice(["Mike Johnson", "Sarah Davis", "Team A", "Team B"])
    )
    db.add(schedule)

# Add sample Transport Routes
routes = [
    {"route_name": "Route A - North", "bus_no": "BUS-001", "driver_name": "Ramu", "driver_id": "DRV001", "timings": "7:00 AM, 2:00 PM", "stops": "Main Gate, Stop 1, Stop 2, School"},
    {"route_name": "Route B - South", "bus_no": "BUS-002", "driver_name": "Ravi", "driver_id": "DRV002", "timings": "7:15 AM, 2:15 PM", "stops": "Main Gate, Stop 3, Stop 4, School"},
    {"route_name": "Route C - East", "bus_no": "BUS-003", "driver_name": "Kumar", "driver_id": "DRV003", "timings": "7:30 AM, 2:30 PM", "stops": "Main Gate, Stop 5, Stop 6, School"},
    {"route_name": "Route D - West", "bus_no": "BUS-004", "driver_name": "Suresh", "driver_id": "DRV004", "timings": "7:45 AM, 2:45 PM", "stops": "Main Gate, Stop 7, Stop 8, School"},
    {"route_name": "Route E - Central", "bus_no": "BUS-005", "driver_name": "Prakash", "driver_id": "DRV005", "timings": "8:00 AM, 3:00 PM", "stops": "Main Gate, Stop 9, Stop 10, School"},
]

for route in routes:
    db_route = TransportRoute(**route)
    db.add(db_route)

# Add sample Visitors
visitor_names = ["Mr. Sharma", "Mrs. Patel", "Mr. Gupta", "Ms. Reddy", "Mr. Khan", "Mrs. Ali", "Mr. Verma", "Ms. Iyer"]
addresses = ["123 Main St", "456 Oak Ave", "789 Pine Rd", "321 Elm St", "654 Maple Dr", "987 Cedar Ln", "246 Birch Way", "135 Walnut Ct"]

for i in range(10):
    visitor = Visitor(
        name=random.choice(visitor_names),
        address=random.choice(addresses),
        time_in=f"{random.randint(8, 12)}:{random.randint(0, 59):02d}",
        date=(datetime.now() - timedelta(days=random.randint(0, 15))).strftime("%Y-%m-%d"),
        time_out=f"{random.randint(13, 17)}:{random.randint(0, 59):02d}" if random.random() > 0.3 else None
    )
    db.add(visitor)

# Add sample Transactions
transaction_types = ["Credit", "Debit"]
descriptions = [
    "Annual Maintenance Fee", "Lab Equipment Purchase", "Sports Equipment", 
    "Library Books", "Cleaning Services", "Electricity Bill", "Water Bill",
    "Internet Services", "Security Services", "Stationery Supplies",
    "Event Sponsorship", "Transport Fee Collection", "Repair Work"
]

for i in range(20):
    transaction = Transaction(
        description=random.choice(descriptions),
        amount=random.randint(1000, 50000),
        type=random.choice(transaction_types),
        date=(datetime.now() - timedelta(days=random.randint(1, 60))).strftime("%Y-%m-%d")
    )
    db.add(transaction)

db.commit()
print("✅ Sample data added successfully!")

# Print summary
print("\n📊 Database Summary:")
print(f"Users: {db.query(User).count()}")
print(f"Complaints: {db.query(Complaint).count()}")
print(f"Infrastructure: {db.query(Infrastructure).count()}")
print(f"Maintenance Schedules: {db.query(MaintenanceSchedule).count()}")
print(f"Transport Routes: {db.query(TransportRoute).count()}")
print(f"Visitors: {db.query(Visitor).count()}")
print(f"Transactions: {db.query(Transaction).count()}")

db.close()

