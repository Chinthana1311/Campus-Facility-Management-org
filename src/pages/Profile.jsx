import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/MainLayout';

const Profile = () => {
    const { user, login } = useAuth(); // Need a way to update ctx. We'll simulate by re-fetching or updating state if possible.
    const navigate = useNavigate();

    // We will initialize form with existing user data
    const [formData, setFormData] = useState({
        name: user?.name || '',
        grade: user?.grade || '',
        section: user?.section || '',
        department: user?.department || '',
        age: user?.age || ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:8000/user/profile/${user.username}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                const updatedUser = await res.json();
                setMessage('Profile updated successfully! Next login will show latest details.');
                // Ideally update AuthContext user here.
            } else {
                setMessage('Failed to update profile.');
            }
        } catch (error) {
            setMessage('Server error.');
        }
    };

    return (
        <MainLayout title="Update Profile">
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card"
                    style={{ width: '100%', maxWidth: '600px', height: 'fit-content' }}
                >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h2 style={{ flex: 1, textAlign: 'center', margin: 0, color: 'var(--text-dark)' }}>Update Profile</h2>
                    <div style={{ width: '24px' }}></div>
                </div>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', background: 'var(--primary)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1rem' }}>
                        <User size={64} color="white" />
                    </div>
                    <h3 style={{ margin: 0 }}>{user?.username}</h3>
                    <p style={{ color: '#666', marginTop: '0.2rem', textTransform: 'capitalize' }}>Role: {user?.role}</p>
                </div>

                {message && (
                    <div style={{ padding: '1rem', marginBottom: '1rem', background: message.includes('success') ? '#dcfce7' : '#fee2e2', color: message.includes('success') ? '#166534' : '#991b1b', borderRadius: '6px', textAlign: 'center' }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>

                    {/* Everyone can update name (as per prompt for admin & maintenance, and helpful for student) */}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }} />
                    </div>

                    {user?.role === 'student' && (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Class (Grade)</label>
                                    <input type="text" name="grade" value={formData.grade} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Section</label>
                                    <input type="text" name="section" value={formData.section} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }} />
                                </div>
                            </div>
                        </>
                    )}

                    {user?.role === 'admin' && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Department</label>
                            <input type="text" name="department" value={formData.department} onChange={handleChange} placeholder="e.g. Facilities, IT, HR" style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }} />
                        </div>
                    )}

                    {user?.role === 'maintenance' && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Age</label>
                            <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Your Age" style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }} />
                        </div>
                    )}

                    <button type="submit" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--primary)', color: 'white', fontWeight: 'bold', borderRadius: '6px', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                        <Save size={20} /> Save Profile Changes
                    </button>
                </form>
            </motion.div>
            </div>
        </MainLayout>
    );
};

export default Profile;
