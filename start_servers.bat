@echo off
echo Starting Backend Server...
start "Backend" cmd /k "cd /d d:\Campus Facility Management-org\backend && python -m uvicorn main:app --reload"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend" cmd /k "cd /d d:\Campus Facility Management-org && npm run dev"

echo.
echo Both servers should be starting!
echo Backend: http://127.0.0.1:8000
echo Frontend: http://localhost:5173
echo Database Viewer: Open database_viewer.html in browser
pause
