import sys
import os

sys.path.append(os.path.abspath('d:\\Campus Facility Management-org\\backend'))

from database import engine
from sqlalchemy import text

with engine.begin() as conn:
    try:
        conn.execute(text("ALTER TABLE transport_routes ADD COLUMN photo TEXT;"))
        print("Column added successfully.")
    except Exception as e:
        print(f"Error overriding or adding column: {e}")
