import sqlite3
c = sqlite3.connect('school.db')
print("Visitors:", [info[1] for info in c.execute("PRAGMA table_info('visitors')").fetchall()])
print("Maintenance:", [info[1] for info in c.execute("PRAGMA table_info('maintenance_schedules')").fetchall()])
c.close()
