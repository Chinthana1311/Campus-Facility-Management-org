-- ============================================
-- PostgreSQL Queries to View Database Data
-- ============================================

-- 1. View ALL Tables
\dt

-- 2. View Users
SELECT * FROM users;

-- 3. View Infrastructure
SELECT * FROM infrastructure;

-- 4. View Complaints
SELECT * FROM complaints;

-- 5. View Maintenance Schedules
SELECT * FROM maintenance_schedules;

-- 6. View Transport Routes
SELECT * FROM transport_routes;

-- 7. View Visitors
SELECT * FROM visitors;

-- 8. View Transactions
SELECT * FROM transactions;

-- 9. Count all records in each table6
SELECT 'users' as table_name, COUNT(*) as total FROM users
UNION ALL
SELECT 'infrastructure', COUNT(*) FROM infrastructure
UNION ALL
SELECT 'complaints', COUNT(*) FROM complaints
UNION ALL
SELECT 'maintenance_schedules', COUNT(*) FROM maintenance_schedules
UNION ALL
SELECT 'transport_routes', COUNT(*) FROM transport_routes
UNION ALL
SELECT 'visitors', COUNT(*) FROM visitors
UNION ALL
SELECT 'transactions', COUNT(*) FROM transactions;
