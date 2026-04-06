from database import Base, engine, SessionLocal
from sqlalchemy import inspect, text

# Check tables
inspector = inspect(engine)
tables = inspector.get_table_names()
print('Tables in database:', tables)

# Check if tables have data
db = SessionLocal()
for table in tables:
    result = db.execute(text(f"SELECT COUNT(*) FROM {table}"))
    count = result.scalar()
    print(f"Table '{table}' has {count} rows")
db.close()

