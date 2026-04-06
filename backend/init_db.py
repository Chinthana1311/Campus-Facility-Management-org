import psycopg2
import os
from dotenv import load_dotenv

load_dotenv()

def upgrade_schema():
    print("Upgrading database schema...")
    database_url = os.environ.get("DATABASE_URL")
    if not database_url:
        print("DATABASE_URL not found!")
        return

    try:
        conn = psycopg2.connect(database_url)
        cursor = conn.cursor()
        
        # We try to add columns one by one. If they exist, we ignore the error.
        columns_to_add = [
            ("department", "VARCHAR"),
            ("age", "INTEGER"),
            ("last_login_date", "VARCHAR"),
            ("last_login_time", "VARCHAR")
        ]
        
        for col_name, col_type in columns_to_add:
            try:
                # In PostgreSQL, we can use IF NOT EXISTS inside a block or check information_schema
                cursor.execute(f"SELECT column_name FROM information_schema.columns WHERE table_name='users' AND column_name='{col_name}'")
                exists = cursor.fetchone()
                if not exists:
                    print(f"Adding column {col_name} to users table...")
                    cursor.execute(f"ALTER TABLE users ADD COLUMN {col_name} {col_type}")
                    conn.commit()
                else:
                    print(f"Column {col_name} already exists.")
            except Exception as e:
                print(f"Error adding {col_name}: {e}")
                conn.rollback()
        
        cursor.close()
        conn.close()
        print("Done upgrading database schema.")
    except Exception as e:
        print(f"Failed to connect and upgrade: {e}")

if __name__ == "__main__":
    upgrade_schema()
