@echo off
echo ========================================
echo   PostgreSQL Database Viewer
echo ========================================
echo.
echo Connecting to cms_db database...
echo Commands you can use:
echo.
echo To see all tables: \dt
echo To see users:       SELECT * FROM users;
echo To see complaints:  SELECT * FROM complaints;
echo To see infrastructure: SELECT * FROM infrastructure;
echo To see transport:   SELECT * FROM transport_routes;
echo To see visitors:    SELECT * FROM visitors;
echo To see transactions: SELECT * FROM transactions;
echo To see maintenance: SELECT * FROM maintenance_schedules;
echo.
echo To exit PostgreSQL: \q
echo.
echo Starting psql...
echo.
cd /d d:\Campus Facility Management-org\backend

REM Try to get credentials from .env file
for /f "tokens=2 delims==" %%a in ('findstr "DATABASE_URL" ..\.env 2^>nul') do (
    set DB_URL=%%a
)

if defined DB_URL (
    psql "%DB_URL%"
) else (
    psql -U postgres -d cms_db -h localhost
)

pause
