from database import engine
from sqlalchemy import text

with engine.connect() as conn:
    conn.execute(text('ALTER TABLE maintenance_schedules ADD COLUMN IF NOT EXISTS photo VARCHAR'))
    conn.execute(text('ALTER TABLE maintenance_schedules ADD COLUMN IF NOT EXISTS deadline_date VARCHAR'))
    conn.execute(text('ALTER TABLE maintenance_schedules ADD COLUMN IF NOT EXISTS deadline_time VARCHAR'))
    conn.commit()
    print('Maintenance table columns added successfully')

# Check visitors table
with engine.connect() as conn:
    result = conn.execute(text('SELECT * FROM visitors LIMIT 1'))
    print('Visitors columns:', result.keys())

