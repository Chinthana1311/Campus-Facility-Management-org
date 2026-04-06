import React, { useState } from 'react';
import MainLayout from '../../components/MainLayout';
import { useData } from '../../context/DataContext';
import { CheckCircle, Clock, Trash2 } from 'lucide-react';

const Complaints = () => {
    const { complaints, updateComplaintStatus, deleteComplaint } = useData();
    const [filter, setFilter] = useState('All');

    const filteredComplaints = filter === 'All'
        ? complaints
        : complaints.filter(c => c.status === filter);

    return (
        <MainLayout title="Student Complaints">
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                {['All', 'Pending', 'Completed'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        style={{
                            padding: '0.5rem 1.2rem',
                            borderRadius: '20px',
                            background: filter === f ? 'var(--primary)' : 'var(--card-bg)',
                            color: filter === f ? 'white' : 'var(--text-color)',
                            border: filter === f ? 'none' : '1px solid #ccc',
                            transition: 'all 0.2s'
                        }}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {filteredComplaints.length === 0 ? <p style={{ color: '#666' }}>No complaints found.</p> : filteredComplaints.map(complaint => (
                    <div key={complaint.id} className="card" style={{ borderLeft: complaint.status === 'Pending' ? '4px solid #F98B75' : '4px solid #4CAF50' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 600, color: '#666' }}>{complaint.type}</span>
                            <span style={{ fontSize: '0.8rem', color: '#999' }}>{complaint.date}</span>
                        </div>

                        <h4 style={{ marginBottom: '0.5rem' }}>{complaint.desc}</h4>
                        <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
                            📍 {complaint.location} <br />
                            👤 {complaint.student}
                        </div>

                        {complaint.image && (
                            <div style={{ marginBottom: '1rem' }}>
                                <img src={complaint.image} alt="Proof" style={{ maxWidth: '100%', maxHeight: '150px', borderRadius: '4px', objectFit: 'cover' }} />
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                            <span style={{
                                display: 'flex', alignItems: 'center', gap: '0.3rem',
                                color: complaint.status === 'Pending' ? '#d9534f' : '#4CAF50',
                                fontWeight: 500,
                                fontSize: '0.9rem'
                            }}>
                                {complaint.status === 'Pending' ? <Clock size={16} /> : <CheckCircle size={16} />}
                                {complaint.status}
                            </span>

                            {complaint.status === 'Pending' && (
                                <button
                                    onClick={() => {
                                        if (window.confirm("Are you sure you want to cancel and delete this complaint?")) {
                                            deleteComplaint(complaint.id);
                                        }
                                    }}
                                    style={{
                                        background: '#d9534f',
                                        color: 'white',
                                        padding: '0.4rem 0.8rem',
                                        fontSize: '0.85rem',
                                        borderRadius: '4px',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                            <button
                                onClick={() => {
                                    if (window.confirm("Are you sure you want to delete this complaint?")) {
                                        deleteComplaint(complaint.id);
                                    }
                                }}
                                style={{
                                    background: '#fce8e6',
                                    color: '#c5221f',
                                    padding: '0.4rem 0.8rem',
                                    fontSize: '0.85rem',
                                    borderRadius: '4px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.3rem',
                                    marginLeft: complaint.status !== 'Pending' ? 'auto' : '0.5rem'
                                }}
                                title="Delete Complaint"
                            >
                                <Trash2 size={14} /> Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </MainLayout>
    );
};

export default Complaints;
