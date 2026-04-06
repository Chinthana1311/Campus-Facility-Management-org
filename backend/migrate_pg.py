from sqlalchemy import text
from database import engine

statements = [
    "ALTER TABLE visitors ADD COLUMN to_visit VARCHAR",
    "ALTER TABLE maintenance_schedules ADD COLUMN photo VARCHAR",
    "ALTER TABLE maintenance_schedules ADD COLUMN deadline_date VARCHAR",
    "ALTER TABLE maintenance_schedules ADD COLUMN deadline_time VARCHAR",
    "ALTER TABLE complaints ADD COLUMN image VARCHAR"
]

with engine.connect() as conn:
    for stmt in statements:
        try:
            conn.execute(text(stmt))
            conn.commit()
            print(f"Success: {stmt}")
        except Exception as e:
            print(f"Skipped: {stmt}")
            conn.rollback()
print("Done")
