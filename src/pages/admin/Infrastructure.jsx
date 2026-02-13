import React, { useState } from 'react';
import MainLayout from '../../components/MainLayout';
import { useData } from '../../context/DataContext';
import { Plus, Search } from 'lucide-react';

const Infrastructure = () => {
    const { infrastructure, addInfrastructure } = useData();
    const [showAddForm, setShowAddForm] = useState(false);
    const [items, setItems] = useState(infrastructure);
    const [newItem, setNewItem] = useState({ name: '', type: 'Classroom', status: 'Good' });

    const handleAdd = (e) => {
        e.preventDefault();
        if (newItem.name) {
            addInfrastructure(newItem);
            setItems([...items, { ...newItem, id: Date.now() }]);
            setNewItem({ name: '', type: 'Classroom', status: 'Good' });
            setShowAddForm(false);
        }
    };

    return (
        <MainLayout title="Infrastructure Monitoring">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                    <input
                        type="text"
                        placeholder="Search facilities..."
                        style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.2rem', borderRadius: '6px', border: '1px solid #ddd' }}
                    />
                </div>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    style={{
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '0.6rem 1.2rem',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <Plus size={18} /> Add Facility
                </button>
            </div>

            {showAddForm && (
                <div className="card" style={{ marginBottom: '1.5rem', animation: 'fadeIn 0.3s' }}>
                    <h3>Add New Facility</h3>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end', marginTop: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Name</label>
                            <input type="text" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }} isRequired />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Type</label>
                            <select value={newItem.type} onChange={e => setNewItem({ ...newItem, type: e.target.value })} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}>
                                <option>Classroom</option>
                                <option>Lab</option>
                                <option>Transport</option>
                                <option>General</option>
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Status</label>
                            <select value={newItem.status} onChange={e => setNewItem({ ...newItem, status: e.target.value })} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}>
                                <option>Good</option>
                                <option>Needs Repair</option>
                                <option>Under Maintenance</option>
                            </select>
                        </div>
                        <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '6px' }}>Save</button>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f5f5f5' }}>
                        <tr>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Type</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Last Maintained</th>
                            <th style={{ padding: '1rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(infrastructure || []).map(item => (
                            <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>{item.name}</td>
                                <td style={{ padding: '1rem' }}>{item.type}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        background: item.status === 'Good' ? '#e6f4ea' : '#fce8e6',
                                        color: item.status === 'Good' ? '#1e8e3e' : '#c5221f',
                                        padding: '0.2rem 0.6rem',
                                        borderRadius: '12px',
                                        fontSize: '0.85rem'
                                    }}>
                                        {item.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', color: '#666' }}>{item.lastMaintained || 'N/A'}</td>
                                <td style={{ padding: '1rem' }}>
                                    <button style={{ color: 'var(--primary)', fontWeight: 500 }}>View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </MainLayout>
    );
};

export default Infrastructure;
