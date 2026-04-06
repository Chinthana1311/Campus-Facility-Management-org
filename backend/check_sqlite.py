import sqlite3

def check_sqlite():
    conn = sqlite3.connect('school.db')
    cursor = conn.cursor()
    
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()
    
    print("Tables in SQLite:")
    for table_tuple in tables:
        table = table_tuple[0]
        cursor.execute(f"SELECT COUNT(*) FROM {table}")
        count = cursor.fetchone()[0]
        print(f"Table '{table}' has {count} rows")

    conn.close()

if __name__ == "__main__":
    check_sqlite()
