import React, { useState, useEffect } from 'react';
import MainLayout from '../../components/MainLayout';
import { Plus, CheckCircle, Clock, DollarSign, Bus, Shield, FileText, Edit2, Trash2 } from 'lucide-react';

// Generic Fetch/Add Component Helper could be used, but implementing individually for clarity

export const Maintenance = () => {
    const [tasks, setTasks] = useState([]);
    const [workers, setWorkers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingMaintenanceId, setEditingMaintenanceId] = useState(null);
    const [formData, setFormData] = useState({ description: '', date: '', time: '', assigned_to: '', deadline_date: '', deadline_time: '' });

    const fetchTasks = async () => {
        const res = await fetch('http://localhost:8000/maintenance');
        if (res.ok) setTasks(await res.json());
    };

    const fetchWorkers = async () => {
        const res = await fetch('http://localhost:8000/users/role/maintenance');
        if (res.ok) setWorkers(await res.json());
    };

    useEffect(() => {
        fetchTasks();
        fetchWorkers();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const isEditing = editingMaintenanceId !== null;
        const url = isEditing ? `http://localhost:8000/maintenance/${editingMaintenanceId}/reschedule` : 'http://localhost:8000/maintenance';
        const method = isEditing ? 'PUT' : 'POST';

        const payload = isEditing ? {
            date: formData.date,
            time: formData.time,
            deadline_date: formData.deadline_date,
            deadline_time: formData.deadline_time
        } : formData;

        const res = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (res.ok) {
            fetchTasks();
            setShowForm(false);
            setEditingMaintenanceId(null);
            setFormData({ description: '', date: '', time: '', assigned_to: '', deadline_date: '', deadline_time: '' });
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            const res = await fetch(`http://localhost:8000/maintenance/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                fetchTasks();
            }
        }
    };

    return (
        <MainLayout title="Cleaning & Maintenance">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Maintenance Scheduler</h3>
                <button onClick={() => setShowForm(!showForm)} style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={16} /> Add Schedule
                </button>
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gap: '1rem' }}>
                        <input placeholder="Task Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required disabled={editingMaintenanceId !== null} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', backgroundColor: editingMaintenanceId ? '#f5f5f5' : 'white' }} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.3rem', display: 'block' }}>Date</label>
                                <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.3rem', display: 'block' }}>Time</label>
                                <input type="time" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} required style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
                            </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.3rem', display: 'block' }}>Deadline Date</label>
                                <input type="date" value={formData.deadline_date} onChange={e => setFormData({ ...formData, deadline_date: e.target.value })} style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.3rem', display: 'block' }}>Deadline Time</label>
                                <input type="time" value={formData.deadline_time} onChange={e => setFormData({ ...formData, deadline_time: e.target.value })} style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
                            </div>
                        </div>
                        <select value={formData.assigned_to} onChange={e => setFormData({ ...formData, assigned_to: e.target.value })} required disabled={editingMaintenanceId !== null} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', backgroundColor: editingMaintenanceId ? '#f5f5f5' : 'var(--card-bg)', color: 'var(--text-color)' }}>
                            <option value="">Assign To Worker</option>
                            {workers.map(w => <option key={w.username} value={w.username}>{w.name}</option>)}
                        </select>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', flex: 1 }}>{editingMaintenanceId ? 'Update Schedule' : 'Save Schedule'}</button>
                            <button type="button" onClick={() => { setShowForm(false); setEditingMaintenanceId(null); setFormData({ description: '', date: '', time: '', assigned_to: '', deadline_date: '', deadline_time: '' }); }} style={{ background: '#ccc', color: '#333', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', flex: 1 }}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
                {tasks.map(task => (
                    <div key={task.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: task.status === 'Completed' ? '4px solid green' : '4px solid orange' }}>
                        <div>
                            <h4>{task.description}</h4>
                            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.2rem' }}>📅 {task.date} at {task.time} | 👷 {task.assigned_to || 'Unassigned'}</p>
                            {(task.deadline_date || task.deadline_time) && (
                                <p style={{ color: '#d9534f', fontSize: '0.85rem', fontWeight: 500 }}>
                                    ⏰ Deadline: {task.deadline_date} {task.deadline_time}
                                </p>
                            )}
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: task.status === 'Completed' ? 'green' : 'orange' }}>{task.status}</span>
                            {task.status !== 'Completed' && (
                                <button onClick={() => {
                                    setFormData(task);
                                    setEditingMaintenanceId(task.id);
                                    setShowForm(true);
                                }} style={{ background: '#fff3cd', color: '#856404', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', marginRight: '0.5rem' }}>
                                    Reschedule
                                </button>
                            )}
                            <button onClick={() => handleDelete(task.id)} style={{ background: '#fce8e6', color: '#c5221f', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </MainLayout>
    );
};

export const Transport = () => {
    const [routes, setRoutes] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingTransportId, setEditingTransportId] = useState(null);
    const [formData, setFormData] = useState({ route_name: '', bus_no: '', driver_name: '', driver_id: '', timings: '', stops: '', photo: '' });

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, photo: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const fetchRoutes = async () => {
        const res = await fetch('http://localhost:8000/transport');
        if (res.ok) setRoutes(await res.json());
    };

    useEffect(() => { fetchRoutes(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const isEditing = editingTransportId !== null;

        const isDuplicate = routes.some(r => 
            (r.driver_id === formData.driver_id || r.bus_no === formData.bus_no) && 
            r.id !== editingTransportId
        );
        if (isDuplicate) {
            alert('Warning: Duplicate entry! A route with this driver ID or bus number already exists.');
            return;
        }

        const url = isEditing ? `http://localhost:8000/transport/${editingTransportId}` : 'http://localhost:8000/transport';
        const method = isEditing ? 'PUT' : 'POST';

        const res = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            fetchRoutes();
            setShowForm(false);
            setEditingTransportId(null);
            setFormData({ route_name: '', bus_no: '', driver_name: '', driver_id: '', timings: '', stops: '', photo: '' });
        } else {
            const err = await res.text();
            alert("Failed to save route. Server response: " + err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this route?")) {
            await fetch(`http://localhost:8000/transport/${id}`, {
                method: 'DELETE'
            });
            fetchRoutes();
        }
    };

    return (
        <MainLayout title="Transport Management">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Bus Routes & Drivers</h3>
                <button onClick={() => setShowForm(!showForm)} style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={16} /> Add Route
                </button>
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <input placeholder="Route Name (e.g. Route A-101)" value={formData.route_name} onChange={e => setFormData({ ...formData, route_name: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input placeholder="Bus Number" value={formData.bus_no} onChange={e => setFormData({ ...formData, bus_no: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input placeholder="Driver Name" value={formData.driver_name} onChange={e => setFormData({ ...formData, driver_name: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input
                            placeholder="Driver ID (e.g. 11DB001)"
                            value={formData.driver_id}
                            onChange={e => setFormData({ ...formData, driver_id: e.target.value })}
                            required
                            pattern="^\d{2}[A-Za-z]{2}\d{3}$"
                            title="Format must be: 2 numbers, 2 letters, 3 numbers (e.g. 11DB001)"
                            style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }}
                        />
                        <input placeholder="Timings (e.g. 6AM, 9AM)" value={formData.timings} onChange={e => setFormData({ ...formData, timings: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <label style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.3rem' }}>Upload Photo</label>
                            <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        </div>
                        <textarea placeholder="Stops (comma separated)" value={formData.stops} onChange={e => setFormData({ ...formData, stops: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', gridColumn: 'span 2' }} rows="2" />
                        <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem' }}>
                            <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', flex: 1 }}>{editingTransportId ? 'Update Route' : 'Save Route'}</button>
                            <button type="button" onClick={() => { setShowForm(false); setEditingTransportId(null); setFormData({ route_name: '', bus_no: '', driver_name: '', driver_id: '', timings: '', stops: '', photo: '' }); }} style={{ background: '#ccc', color: '#333', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', flex: 1 }}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {routes.map(route => (
                    <div key={route.id} className="card" style={{ position: 'relative' }}>
                        {route.photo && <img src={route.photo} alt="Transport" style={{ position: 'absolute', top: '1rem', right: '1rem', width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '2px solid #eee' }} />}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <Bus size={20} color="var(--primary)" />
                            <h4 style={{ margin: 0 }}>{route.route_name}</h4>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#555', lineHeight: '1.6' }}>
                            <p><strong>Driver:</strong> {route.driver_name} ({route.driver_id})</p>
                            <p><strong>Bus No:</strong> {route.bus_no}</p>
                            <p><strong>Timings:</strong> {route.timings}</p>
                            <p><strong>Stops:</strong> {route.stops}</p>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '1rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                            <button onClick={() => { setFormData(route); setEditingTransportId(route.id); setShowForm(true); }} style={{ background: '#e6f4ea', color: 'green', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Edit2 size={14} /> Edit</button>
                            <button onClick={() => handleDelete(route.id)} style={{ background: '#fce8e6', color: '#c5221f', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Trash2 size={14} /> Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </MainLayout>
    );
};

export const Security = () => {
    const [visitors, setVisitors] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingVisitorId, setEditingVisitorId] = useState(null);
    const [formData, setFormData] = useState({ name: '', address: '', time_in: '', date: new Date().toISOString().split('T')[0], to_visit: '' });

    const fetchVisitors = async () => {
        const res = await fetch('http://localhost:8000/visitors');
        if (res.ok) setVisitors(await res.json());
    };

    useEffect(() => { fetchVisitors(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const isEditing = editingVisitorId !== null;
        const url = isEditing ? `http://localhost:8000/visitors/${editingVisitorId}` : 'http://localhost:8000/visitors';
        const method = isEditing ? 'PUT' : 'POST';

        const payload = {
            name: formData.name,
            address: formData.address,
            time_in: formData.time_in,
            date: formData.date,
            to_visit: formData.to_visit
        };

        const res = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (res.ok) {
            fetchVisitors();
            setShowForm(false);
            setEditingVisitorId(null);
            setFormData({ name: '', address: '', time_in: '', date: new Date().toISOString().split('T')[0], to_visit: '' });
        } else {
            const err = await res.text();
            alert("Failed to save visitor. Server response: " + err);
        }
    };

    const handleCheckout = async (id) => {
        const timeOut = new Date().toLocaleTimeString();
        await fetch(`http://localhost:8000/visitors/${id}/checkout?time_out=${timeOut}`, {
            method: 'PUT'
        });
        fetchVisitors();
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this visitor record?")) {
            await fetch(`http://localhost:8000/visitors/${id}`, {
                method: 'DELETE'
            });
            fetchVisitors();
        }
    };

    return (
        <MainLayout title="Security Management">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Visitor Entry System</h3>
                <button onClick={() => setShowForm(!showForm)} style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={16} /> New Visitor
                </button>
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <input placeholder="Visitor Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input placeholder="Address" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input placeholder="To Visit (Whom)" value={formData.to_visit} onChange={e => setFormData({ ...formData, to_visit: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', gridColumn: 'span 2' }} />
                        <input type="time" placeholder="Time In" value={formData.time_in} onChange={e => setFormData({ ...formData, time_in: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem' }}>
                            <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', flex: 1 }}>{editingVisitorId ? 'Update Entry' : 'Register Entry'}</button>
                            {editingVisitorId && (
                                <button type="button" onClick={() => { setShowForm(false); setEditingVisitorId(null); setFormData({ name: '', address: '', time_in: '', date: new Date().toISOString().split('T')[0], to_visit: '' }); }} style={{ background: '#ccc', color: '#333', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', flex: 1 }}>Cancel</button>
                            )}
                        </div>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f5f5f5' }}>
                        <tr>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Address</th>
                            <th style={{ padding: '1rem' }}>To Visit</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Time In</th>
                            <th style={{ padding: '1rem' }}>Time Out</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visitors.map(v => (
                            <tr key={v.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>{v.name}</td>
                                <td style={{ padding: '1rem' }}>{v.address}</td>
                                <td style={{ padding: '1rem' }}>{v.to_visit}</td>
                                <td style={{ padding: '1rem' }}>{v.date}</td>
                                <td style={{ padding: '1rem' }}>{v.time_in}</td>
                                <td style={{ padding: '1rem' }}>{v.time_out || '-'}</td>
                                <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                                    <button onClick={() => { setFormData(v); setEditingVisitorId(v.id); setShowForm(true); }} style={{ background: '#e6f4ea', color: 'green', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Edit</button>
                                    {!v.time_out && (
                                        <button onClick={() => handleCheckout(v.id)} style={{ background: '#fce8e6', color: '#c5221f', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Check Out</button>
                                    )}
                                    <button onClick={() => handleDelete(v.id)} style={{ background: '#d9534f', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </MainLayout>
    );
};

// ... (previous imports)

export const Reports = () => {
    // Renamed to Records as per request
    const [transactions, setTransactions] = useState([]);
    const [complaints, setComplaints] = useState([]); // New state for graph
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ description: '', amount: '', type: 'Credit', date: new Date().toISOString().split('T')[0] });

    const fetchTransactions = async () => {
        const res = await fetch('http://localhost:8000/transactions');
        if (res.ok) setTransactions(await res.json());
    };

    const fetchComplaints = async () => { // Fetch complaints for graph
        const res = await fetch('http://localhost:8000/complaints');
        if (res.ok) setComplaints(await res.json());
    };

    useEffect(() => {
        fetchTransactions();
        fetchComplaints();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:8000/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            fetchTransactions();
            setShowForm(false);
            setFormData({ description: '', amount: '', type: 'Credit', date: new Date().toISOString().split('T')[0] });
        }
    };

    // Calculate totals
    const totalCredit = transactions.filter(t => t.type === 'Credit').reduce((acc, curr) => acc + curr.amount, 0);
    const totalDebit = transactions.filter(t => t.type === 'Debit').reduce((acc, curr) => acc + curr.amount, 0);
    const balance = totalCredit - totalDebit;

    // Calculate Graph Data
    const totalComplaints = complaints.length;
    const pending = complaints.filter(c => c.status === 'Pending').length;
    const completed = complaints.filter(c => c.status !== 'Pending').length; // Assuming anything not pending is completed/solved

    // Simple bar heights (max 100%)
    const pendingHeight = totalComplaints ? (pending / totalComplaints) * 100 : 0;
    const completedHeight = totalComplaints ? (completed / totalComplaints) * 100 : 0;

    return (
        <MainLayout title="Records & Statistics">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div className="card" style={{ textAlign: 'center' }}>
                    <p>Total Income</p>
                    <h2 style={{ color: 'green' }}>${totalCredit}</h2>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <p>Total Expenses</p>
                    <h2 style={{ color: 'red' }}>${totalDebit}</h2>
                </div>
                <div className="card" style={{ textAlign: 'center' }}>
                    <p>Net Balance</p>
                    <h2 style={{ color: 'blue' }}>${balance}</h2>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Money Transactions</h3>
                <button onClick={() => setShowForm(!showForm)} style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={16} /> Add Transaction
                </button>
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '1.5rem' }}>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', alignItems: 'end' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Description</label>
                            <input value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Amount</label>
                            <input type="number" value={formData.amount} onChange={e => setFormData({ ...formData, amount: parseInt(e.target.value) })} required style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.2rem', fontSize: '0.8rem' }}>Type</label>
                            <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} style={{ width: '100%', padding: '0.6rem', borderRadius: '4px', border: '1px solid #ddd' }}>
                                <option>Credit</option>
                                <option>Debit</option>
                            </select>
                        </div>
                        <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '6px', border: 'none', cursor: 'pointer', height: 'fit-content' }}>Save</button>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f5f5f5' }}>
                        <tr>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Description</th>
                            <th style={{ padding: '1rem' }}>Type</th>
                            <th style={{ padding: '1rem', textAlign: 'right' }}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(t => (
                            <tr key={t.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1rem' }}>{t.date}</td>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>{t.description}</td>
                                <td style={{ padding: '1rem', color: t.type === 'Credit' ? 'green' : 'red' }}>{t.type}</td>
                                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold' }}>${t.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h3>Problem Solved Statistics</h3>
                <div style={{ background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '300px' }}>
                    <div style={{ textAlign: 'center', width: '30%' }}>
                        <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginBottom: '0.5rem' }}>
                            <div style={{ width: '60%', height: `${pendingHeight}%`, background: '#d9534f', borderRadius: '4px 4px 0 0', transition: 'height 0.5s ease' }}></div>
                        </div>
                        <p style={{ fontWeight: 'bold' }}>Pending ({pending})</p>
                    </div>
                    <div style={{ textAlign: 'center', width: '30%' }}>
                        <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', marginBottom: '0.5rem' }}>
                            <div style={{ width: '60%', height: `${completedHeight}%`, background: '#4CAF50', borderRadius: '4px 4px 0 0', transition: 'height 0.5s ease' }}></div>
                        </div>
                        <p style={{ fontWeight: 'bold' }}>Solved ({completed})</p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};
