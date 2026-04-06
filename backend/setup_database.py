import psycopg2
from psycopg2.extensions import ISOLATION_LEVEL_AUTOCOMMIT
import os
import sys
import getpass

def main():
    print("========================================")
    print(" Campus Facility DB Setup Script ")
    print("========================================")
    
    # Check if password is provided as command-line argument
    if len(sys.argv) > 1:
        password = sys.argv[1]
    else:
        print("\nPlease enter the password you set for the 'postgres' user during installation.")
        password = getpass.getpass("PostgreSQL Password: ")

    # 1. Test connection to the default 'postgres' database
    try:
        conn = psycopg2.connect(
            dbname="postgres",
            user="postgres",
            password=password,
            host="localhost"
        )
        conn.set_isolation_level(ISOLATION_LEVEL_AUTOCOMMIT)
        print("\n✅ Successfully connected to PostgreSQL!")
    except Exception as e:
        print("\n❌ Failed to connect to PostgreSQL with the provided password.")
        print(f"Error details: {e}")
        print("Please check your password and try again.")
        sys.exit(1)

    # 2. Check if cms_db exists, create if not
    cursor = conn.cursor()
    cursor.execute("SELECT 1 FROM pg_catalog.pg_database WHERE datname = 'cms_db'")
    exists = cursor.fetchone()
    
    if not exists:
        print("⏳ Creating database 'cms_db'...")
        cursor.execute("CREATE DATABASE cms_db")
        print("✅ Database 'cms_db' created successfully.")
    else:
        print("ℹ️ Database 'cms_db' already exists.")
        
    cursor.close()
    conn.close()
    
    # 3. Write to .env file in the current directory
    env_content = f"DATABASE_URL=postgresql://postgres:{password}@localhost/cms_db\n"
    print("⏳ Updating connection credentials in .env ...")
    with open(".env", "w") as f:
        f.write(env_content)
    print("✅ Created .env file with your credentials.")
    
    print("\n🎉 Setup complete! You can now start the backend.")
    print("To start the backend, run:")
    print("    uvicorn main:app --reload")

if __name__ == "__main__":
    main()

