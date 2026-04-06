import React, { useState } from 'react';
import MainLayout from '../../components/MainLayout';
import { useData } from '../../context/DataContext';
import { Upload, CheckCircle, Clock, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const StudentDashboard = () => {
    const { complaints, addComplaint } = useData();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('new'); // 'new' or 'history'
    const [formData, setFormData] = useState({
        type: 'Electrical',
        desc: '',
        location: '',
        image: null
    });
    const [submitted, setSubmitted] = useState(false);

    const myComplaints = complaints.filter(c => c.student === user?.name);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Create a fake local URL for preview
            const url = URL.createObjectURL(file);
            setFormData({ ...formData, image: url });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await addComplaint({
            type: formData.type,
            desc: formData.desc,
            location: formData.location,
            student: user?.name || 'Unknown Student', // Use authenticated user
            image: formData.image
        });

        if (success) {
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setFormData({ type: 'Electrical', desc: '', location: '', image: null });
                setActiveTab('history');
            }, 2000);
        } else {
            alert("Failed to submit complaint. Please try again.");
        }
    };

    return (
        <MainLayout title="Student Dashboard">
            <div className="card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--primary)', color: 'white', border: 'none' }}>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={48} color="white" />
                </div>
                <div>
                    <h2 style={{ margin: 0, color: 'white' }}>{user?.name || 'Student Name'}</h2>
                    <p style={{ margin: '0.2rem 0 0', opacity: 0.9, color: 'white' }}>
                        Class: {user?.grade || 'N/A'} | Section: {user?.section || 'N/A'}
                    </p>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    onClick={() => setActiveTab('new')}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        borderRadius: '8px',
                        background: activeTab === 'new' ? 'var(--primary)' : 'white',
                        color: activeTab === 'new' ? 'white' : 'var(--text-color)',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        fontWeight: 'bold'
                    }}
                >
                    Report Issue
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    style={{
                        flex: 1,
                        padding: '1rem',
                        borderRadius: '8px',
                        background: activeTab === 'history' ? 'var(--primary)' : 'white',
                        color: activeTab === 'history' ? 'white' : 'var(--text-color)',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        fontWeight: 'bold'
                    }}
                >
                    My Complaints
                </button>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'new' ? (
                    <motion.div
                        key="new"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="card"
                        style={{ maxWidth: '600px', margin: '0 auto' }}
                    >
                        {submitted ? (
                            <div style={{ textAlign: 'center', padding: '2rem' }}>
                                <CheckCircle size={64} color="#4CAF50" style={{ marginBottom: '1rem' }} />
                                <h3>Complaint Submitted!</h3>
                                <p>Admins have been notified.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Issue Category</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    >
                                        <option>Electrical (Fan/Light)</option>
                                        <option>Furniture (Desk/Chair)</option>
                                        <option>Plumbing (Water/Washroom)</option>
                                        <option>Lab Equipment</option>
                                        <option>Cleanliness</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Location</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Class 10A, Washroom 2F"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                        required
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Description</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Describe the issue..."
                                        value={formData.desc}
                                        onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                        required
                                    />
                                </div>

                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Upload Proof (Optional)</label>
                                    <div style={{ border: '2px dashed #ddd', padding: '1rem', borderRadius: '6px', textAlign: 'center', cursor: 'pointer', position: 'relative' }}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                                        />
                                        {formData.image ? (
                                            <img src={formData.image} alt="Preview" style={{ maxHeight: '100px', borderRadius: '4px' }} />
                                        ) : (
                                            <div style={{ color: '#888' }}>
                                                <Upload size={24} style={{ marginBottom: '0.5rem' }} />
                                                <p>Click to upload image</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    style={{
                                        padding: '1rem',
                                        background: 'var(--secondary)',
                                        color: 'white',
                                        fontWeight: 'bold',
                                        borderRadius: '6px',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Submit Complaint
                                </button>
                            </form>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="history"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{ display: 'grid', gap: '1rem' }}
                    >
                        {myComplaints.length === 0 ? <p style={{ textAlign: 'center', color: '#888' }}>No complaints history.</p> : myComplaints.map(c => (
                            <div key={c.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h4 style={{ marginBottom: '0.3rem' }}>{c.type}</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>{c.desc}</p>
                                    <p style={{ fontSize: '0.8rem', color: '#999', marginTop: '0.2rem' }}>📍 {c.location} | 📅 {c.date}</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{
                                        display: 'flex', alignItems: 'center', gap: '0.3rem',
                                        color: c.status === 'Pending' ? '#d9534f' : '#4CAF50',
                                        fontWeight: 600
                                    }}>
                                        {c.status === 'Pending' ? <Clock size={16} /> : <CheckCircle size={16} />}
                                        {c.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </MainLayout>
    );
};

export default StudentDashboard;
