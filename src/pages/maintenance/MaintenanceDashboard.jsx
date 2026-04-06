import React, { useState, useEffect } from 'react';
import MainLayout from '../../components/MainLayout';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle, Clock, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MaintenanceDashboard = () => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPhotos, setSelectedPhotos] = useState({});

    const handlePhotoChange = (taskId, e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedPhotos(prev => ({ ...prev, [taskId]: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const fetchTasks = async () => {
        try {
            const response = await fetch('http://localhost:8000/maintenance');
            if (response.ok) {
                const data = await response.json();
                // Filter tasks assigned to this worker
                const myTasks = data.filter(t => t.assigned_to === user?.username || t.assigned_to === user?.name);
                setTasks(myTasks);
            }
        } catch (error) {
            console.error("Failed to fetch maintenance tasks", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [user]);

    const markCompleted = async (taskId, photoBase64) => {
        try {
            const response = await fetch(`http://localhost:8000/maintenance/${taskId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'Completed', photo: photoBase64 || null })
            });
            if (response.ok) {
                fetchTasks();
            }
        } catch (error) {
            console.error("Failed to update task", error);
        }
    };

    return (
        <MainLayout title="Maintenance Dashboard">
            <div className="card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--primary)', color: 'white', border: 'none' }}>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <CheckCircle size={48} color="white" />
                </div>
                <div>
                    <h2 style={{ margin: 0, color: 'white' }}>{user?.name || 'Worker Name'}</h2>
                    <p style={{ margin: '0.2rem 0 0', opacity: 0.9, color: 'white' }}>
                        Role: Maintenance Team Member
                    </p>
                </div>
            </div>

            <h3 style={{ marginBottom: '1rem' }}>My Assigned Tasks</h3>

            {loading ? (
                <p>Loading...</p>
            ) : tasks.length === 0 ? (
                <p style={{ color: '#888' }}>No maintenance tasks assigned to you right now.</p>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {tasks.map(t => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card"
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: t.status === 'Completed' ? '4px solid #4CAF50' : '4px solid var(--primary)' }}
                        >
                            <div>
                                <h4 style={{ marginBottom: '0.3rem' }}>{t.description}</h4>
                                <p style={{ fontSize: '0.9rem', color: '#666' }}>📅 {t.date} | ⏰ {t.time}</p>
                            </div>
                            <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{
                                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                                    color: t.status === 'Pending' ? '#d9534f' : '#4CAF50',
                                    fontWeight: 600
                                }}>
                                    {t.status === 'Pending' ? <Clock size={16} /> : <CheckCircle size={16} />}
                                    {t.status}
                                </span>

                                {t.status === 'Completed' && t.photo && (
                                    <div style={{ marginLeft: '1rem' }}>
                                        <img src={t.photo} alt="Completion Proof" style={{ height: '40px', width: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                                    </div>
                                )}

                                {t.status === 'Pending' && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handlePhotoChange(t.id, e)}
                                            style={{ fontSize: '0.8rem', maxWidth: '180px' }}
                                        />
                                        <button
                                            onClick={() => markCompleted(t.id, selectedPhotos[t.id])}
                                            style={{
                                                padding: '0.5rem 1rem',
                                                background: '#4CAF50',
                                                color: 'white',
                                                borderRadius: '4px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.3rem',
                                                fontWeight: 'bold',
                                                border: 'none',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <Check size={16} /> Done
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </MainLayout>
    );
};

export default MaintenanceDashboard;
