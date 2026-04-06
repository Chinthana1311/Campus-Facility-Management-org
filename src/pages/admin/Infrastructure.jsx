import React, { useState, useEffect } from 'react';
import MainLayout from '../../components/MainLayout';
import { Plus, Trash2, Edit2, CheckCircle, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Infrastructure = () => {
    const [activeTab, setActiveTab] = useState('classrooms'); // 'classrooms' or 'labs' or 'add'
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        type: 'Classroom',
        status: 'Active',
        lastMaintained: new Date().toISOString().split('T')[0]
    });
    const [editingId, setEditingId] = useState(null);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/infrastructure');
            if (response.ok) {
                const data = await response.json();
                setItems(data);
            }
        } catch (error) {
            console.error("Failed to fetch infrastructure", error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleEditClick = (item) => {
        setFormData(item);
        setEditingId(item.id);
        setActiveTab('add');
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            const isEditing = editingId !== null;
            const url = isEditing ? `http://localhost:8000/infrastructure/${editingId}` : 'http://localhost:8000/infrastructure';
            const method = isEditing ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                alert(isEditing ? "Updated successfully!" : "Added successfully!");
                setFormData({ name: '', type: 'Classroom', status: 'Active', lastMaintained: new Date().toISOString().split('T')[0] });
                setEditingId(null);
                fetchData();
                setActiveTab('classrooms');
            }
        } catch (error) {
            alert("Failed to save.");
        }
    };

    const filteredItems = items.filter(item =>
        activeTab === 'classrooms' ? item.type === 'Classroom' : item.type === 'Lab'
    );

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this infrastructure item?")) {
            try {
                const response = await fetch(`http://localhost:8000/infrastructure/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    fetchData();
                } else {
                    alert("Failed to delete.");
                }
            } catch (error) {
                alert("Network error. Failed to delete.");
            }
        }
    };

    return (
        <MainLayout title="Infrastructure Monitoring">
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button
                    onClick={() => setActiveTab('classrooms')}
                    style={{
                        padding: '0.8rem 1.5rem',
                        borderRadius: '8px',
                        background: activeTab === 'classrooms' ? 'var(--primary)' : 'var(--bg-light)',
                        color: activeTab === 'classrooms' ? 'white' : 'var(--text-color)',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Classrooms (LKG-12th)
                </button>
                <button
                    onClick={() => setActiveTab('labs')}
                    style={{
                        padding: '0.8rem 1.5rem',
                        borderRadius: '8px',
                        background: activeTab === 'labs' ? 'var(--primary)' : 'var(--bg-light)',
                        color: activeTab === 'labs' ? 'white' : 'var(--text-color)',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Laboratories
                </button>
                <button
                    onClick={() => {
                        setFormData({ name: '', type: 'Classroom', status: 'Active', lastMaintained: new Date().toISOString().split('T')[0] });
                        setEditingId(null);
                        setActiveTab('add');
                    }}
                    style={{
                        marginLeft: 'auto',
                        padding: '0.8rem 1.5rem',
                        borderRadius: '8px',
                        background: 'var(--secondary)',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontWeight: 'bold'
                    }}
                >
                    <Plus size={18} /> Add New
                </button>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'add' ? (
                    <motion.div
                        key="add-form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="card"
                        style={{ maxWidth: '600px' }}
                    >
                        <h3>{editingId ? 'Edit Class/Lab' : 'Add New Class/Lab'}</h3>
                        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name (e.g., "Class 1-A", "Chemistry Lab")</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Type</label>
                                <select
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                >
                                    <option value="Classroom">Classroom</option>
                                    <option value="Lab">Lab</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                >
                                    <option value="Active">Active</option>
                                    <option value="Maintenance">Under Maintenance</option>
                                    <option value="Closed">Closed</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Last Maintained</label>
                                <input
                                    type="date"
                                    value={formData.lastMaintained}
                                    onChange={(e) => setFormData({ ...formData, lastMaintained: e.target.value })}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" style={{ padding: '0.8rem 2rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>{editingId ? 'Update' : 'Save'}</button>
                                <button type="button" onClick={() => { setActiveTab('classrooms'); setEditingId(null); }} style={{ padding: '0.8rem 2rem', background: '#ccc', color: '#333', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                            </div>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}
                    >
                        {loading ? <p>Loading...</p> : filteredItems.length === 0 ? <p>No items found.</p> : filteredItems.map(item => (
                            <div key={item.id} className="card" style={{ borderLeft: `4px solid ${item.status === 'Active' ? '#4CAF50' : '#d9534f'}` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <h3 style={{ margin: 0 }}>{item.name}</h3>
                                    {item.status === 'Active' ? <CheckCircle size={20} color="#4CAF50" /> : <AlertTriangle size={20} color="#d9534f" />}
                                </div>
                                <p style={{ color: '#666', marginTop: '0.5rem' }}>Type: {item.type}</p>
                                <p style={{ color: '#666' }}>Status: {item.status}</p>
                                <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '1rem' }}>Last Maintained: {item.lastMaintained}</p>
                                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto', paddingTop: '1rem', gap: '0.5rem' }}>
                                    <button onClick={() => handleEditClick(item)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--primary)' }} title="Edit">
                                        <Edit2 size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(item.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#d9534f', fontSize: '1.2rem' }} title="Delete">
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </MainLayout>
    );
};

export default Infrastructure;
