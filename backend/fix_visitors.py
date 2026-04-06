from database import engine
from sqlalchemy import text

with engine.connect() as conn:
    conn.execute(text('ALTER TABLE visitors ADD COLUMN IF NOT EXISTS to_visit VARCHAR'))
    conn.commit()
    print('Visitors table fixed - to_visit column added')

