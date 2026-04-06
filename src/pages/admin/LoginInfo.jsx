import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MainLayout from '../../components/MainLayout';

const LoginInfo = () => {
    const [users, setUsers] = useState([]);
    const [loginHistory, setLoginHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchLoginInfo();
    }, []);

    const fetchLoginInfo = async () => {
        try {
            const [resUsers, resHistory] = await Promise.all([
                fetch('http://localhost:8000/admin/login-info'),
                fetch('http://localhost:8000/login-history')
            ]);
            if (resUsers.ok) setUsers(await resUsers.json());
            if (resHistory.ok) setLoginHistory(await resHistory.json());
        } catch (error) {
            console.error("Failed to fetch login info");
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:8000/admin/update-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: selectedUser.username, new_password: newPassword })
            });

            if (res.ok) {
                setMessage('Password updated successfully');
                setNewPassword('');
                setSelectedUser(null);
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Failed to update password');
            }
        } catch (error) {
            setMessage('Error connecting to server');
        }
    };

    const handleDeleteUser = async (username) => {
        if (!window.confirm(`Are you sure you want to delete user ${username}?`)) return;
        try {
            const res = await fetch(`http://localhost:8000/users/${encodeURIComponent(username)}`, { method: 'DELETE' });
            if (res.ok) {
                setMessage(`User ${username} deleted successfully`);
                fetchLoginInfo();
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Failed to delete user');
            }
        } catch (error) {
            setMessage('Error connecting to server');
        }
    };

    const handleDeleteHistory = async (id) => {
        if (!window.confirm("Are you sure you want to delete this login history record?")) return;
        try {
            const res = await fetch(`http://localhost:8000/login-history/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setMessage("Login history record deleted successfully");
                fetchLoginInfo();
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Failed to delete login history record');
            }
        } catch (error) {
            setMessage('Error connecting to server');
        }
    };

    if (loading) return <div>Loading login info...</div>;

    const students = users.filter(u => u.role === 'student');
    const maintenance = users.filter(u => u.role === 'maintenance');

    const renderTable = (data, title) => (
        <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{title}</h3>
            <div style={{ overflowX: 'auto', background: 'var(--card-bg)', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: 'var(--card-bg)', borderBottom: '2px solid var(--card-border)' }}>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Username</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Name</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Last Login Date</th>
                            <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Last Login Time</th>
                            <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 'bold', color: 'var(--text-color)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((u, i) => (
                            <tr key={u.username} style={{ borderBottom: '1px solid var(--card-border)', background: i % 2 === 0 ? 'var(--bg-color)' : 'var(--card-bg)' }}>
                                <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{u.username}</td>
                                <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{u.name}</td>
                                <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{u.last_login_date || 'Never'}</td>
                                <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{u.last_login_time || 'N/A'}</td>
                                <td style={{ padding: '1rem', textAlign: 'center' }}>
                                    <button
                                        onClick={() => setSelectedUser(u)}
                                        style={{
                                            padding: '0.4rem 0.8rem',
                                            background: 'var(--primary)',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                            fontWeight: '500',
                                            marginRight: '0.5rem',
                                            fontSize: '0.85rem'
                                        }}
                                    >
                                        Change Password
                                    </button>
                                    <button
                                        onClick={() => handleDeleteUser(u.username)}
                                        style={{
                                            padding: '0.4rem 0.8rem',
                                            background: '#ef4444',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                            fontWeight: '500',
                                            fontSize: '0.85rem'
                                        }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {data.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-color)' }}>No data available</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <MainLayout title="Admin Login Information">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ padding: '0', maxWidth: '1200px', margin: '0 auto' }}
            >
                <h2 style={{ marginBottom: '2rem', color: 'var(--text-color)' }}>User Login Information</h2>

                {message && (
                    <div style={{ padding: '1rem', marginBottom: '1rem', background: '#dcfce7', color: '#166534', borderRadius: '6px' }}>
                        {message}
                    </div>
                )}

                {renderTable(students, "Student Logins")}
                {renderTable(maintenance, "Maintenance Team Logins")}

                <div style={{ marginTop: '3rem', marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Complete Login History Log</h3>
                    <div style={{ overflowX: 'auto', background: 'var(--card-bg)', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', maxHeight: '400px', overflowY: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ position: 'sticky', top: 0, background: 'var(--card-bg)', zIndex: 1 }}>
                                <tr style={{ borderBottom: '2px solid var(--card-border)' }}>
                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Username</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Role</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Date</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', color: 'var(--text-color)' }}>Time</th>
                                    <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 'bold', color: 'var(--text-color)' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loginHistory.map((h, i) => (
                                    <tr key={h.id || i} style={{ borderBottom: '1px solid var(--card-border)', background: i % 2 === 0 ? 'var(--bg-color)' : 'var(--card-bg)' }}>
                                        <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{h.username}</td>
                                        <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{h.role}</td>
                                        <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{h.login_date}</td>
                                        <td style={{ padding: '1rem', color: 'var(--text-color)' }}>{h.login_time}</td>
                                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                                            <button
                                                onClick={() => handleDeleteHistory(h.id)}
                                                style={{
                                                    padding: '0.4rem 0.8rem',
                                                    background: '#ef4444',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '6px',
                                                    cursor: 'pointer',
                                                    fontWeight: '500',
                                                    fontSize: '0.85rem'
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {loginHistory.length === 0 && (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-color)' }}>No history available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Password Change Modal */}
                {selectedUser && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                    }}>
                        <div style={{ background: 'var(--card-bg)', color: 'var(--text-color)', padding: '2rem', borderRadius: '12px', width: '90%', maxWidth: '400px' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Change Password for {selectedUser.username}</h3>
                            <form onSubmit={handlePasswordChange}>
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--card-border)', marginBottom: '1rem', background: 'var(--bg-color)', color: 'var(--text-color)' }}
                                />
                                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                    <button type="button" onClick={() => setSelectedUser(null)} style={{ padding: '0.8rem 1.5rem', background: 'var(--bg-color)', color: 'var(--text-color)', border: '1px solid var(--card-border)', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                                    <button type="submit" style={{ padding: '0.8rem 1.5rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </motion.div>
        </MainLayout>
    );
};

export default LoginInfo;
