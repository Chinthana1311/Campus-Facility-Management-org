import psycopg2
import os
from dotenv import load_dotenv

load_dotenv()
db_url = os.environ.get("DATABASE_URL", "postgresql://postgres:Sindhu124680@localhost/cms_db")

try:
    conn = psycopg2.connect(db_url)
    conn.autocommit = True
    cur = conn.cursor()
    
    # Try adding columns to transport_routes
    try:
        cur.execute("ALTER TABLE transport_routes ADD COLUMN photo TEXT;")
        print("Added photo to transport_routes")
    except psycopg2.errors.DuplicateColumn:
        print("photo exists")
    except Exception as e:
        print(f"Error on photo: {e}")

    # Try adding columns to visitors
    try:
        cur.execute("ALTER TABLE visitors ADD COLUMN time_out TEXT;")
        print("Added time_out to visitors")
    except psycopg2.errors.DuplicateColumn:
        print("time_out exists")
    except Exception as e:
        print(f"Error on time_out: {e}")

    try:
        cur.execute("ALTER TABLE visitors ADD COLUMN signature TEXT;")
        print("Added signature to visitors")
    except psycopg2.errors.DuplicateColumn:
        print("signature exists")
    except Exception as e:
        print(f"Error on signature: {e}")

    try:
        cur.execute("ALTER TABLE visitors ADD COLUMN to_visit TEXT;")
        print("Added to_visit to visitors")
    except psycopg2.errors.DuplicateColumn:
        print("to_visit exists")
    except Exception as e:
        print(f"Error on to_visit: {e}")

    cur.close()
    conn.close()
    print("Migration successful")
except Exception as base_e:
    print(f"Base DB connection fail: {base_e}")
