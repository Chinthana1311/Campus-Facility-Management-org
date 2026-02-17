import React, { useState, useEffect } from 'react';
import MainLayout from '../../components/MainLayout';
import { Plus, CheckCircle, Clock, DollarSign, Bus, Shield, FileText } from 'lucide-react';

// Generic Fetch/Add Component Helper could be used, but implementing individually for clarity

export const Maintenance = () => {
    const [tasks, setTasks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ description: '', date: '', time: '', assigned_to: '' });

    const fetchTasks = async () => {
        const res = await fetch('http://localhost:8000/maintenance');
        if (res.ok) setTasks(await res.json());
    };

    useEffect(() => { fetchTasks(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:8000/maintenance', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            fetchTasks();
            setShowForm(false);
            setFormData({ description: '', date: '', time: '', assigned_to: '' });
        }
    };

    const handleStatusUpdate = async (id, status) => {
        await fetch(`http://localhost:8000/maintenance/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        fetchTasks();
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
                        <input placeholder="Task Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                            <input type="time" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        </div>
                        <input placeholder="Assigned To (Team/Person)" value={formData.assigned_to} onChange={e => setFormData({ ...formData, assigned_to: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>Save Schedule</button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gap: '1rem' }}>
                {tasks.map(task => (
                    <div key={task.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: task.status === 'Completed' ? '4px solid green' : '4px solid orange' }}>
                        <div>
                            <h4>{task.description}</h4>
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>📅 {task.date} at {task.time} | 👷 {task.assigned_to || 'Unassigned'}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: task.status === 'Completed' ? 'green' : 'orange' }}>{task.status}</span>
                            {task.status !== 'Completed' && (
                                <button onClick={() => handleStatusUpdate(task.id, 'Completed')} style={{ background: '#e6f4ea', color: 'green', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer' }}>
                                    Mark Done
                                </button>
                            )}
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
    const [formData, setFormData] = useState({ route_name: '', bus_no: '', driver_name: '', driver_id: '', timings: '', stops: '' });

    const fetchRoutes = async () => {
        const res = await fetch('http://localhost:8000/transport');
        if (res.ok) setRoutes(await res.json());
    };

    useEffect(() => { fetchRoutes(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:8000/transport', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            fetchRoutes();
            setShowForm(false);
            setFormData({ route_name: '', bus_no: '', driver_name: '', driver_id: '', timings: '', stops: '' });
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
                        <input placeholder="Driver ID" value={formData.driver_id} onChange={e => setFormData({ ...formData, driver_id: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input placeholder="Timings (e.g. 6AM, 9AM)" value={formData.timings} onChange={e => setFormData({ ...formData, timings: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', gridColumn: 'span 2' }} />
                        <textarea placeholder="Stops (comma separated)" value={formData.stops} onChange={e => setFormData({ ...formData, stops: e.target.value })} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd', gridColumn: 'span 2' }} rows="2" />
                        <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', gridColumn: 'span 2' }}>Save Route</button>
                    </form>
                </div>
            )}

            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
                {routes.map(route => (
                    <div key={route.id} className="card">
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
                    </div>
                ))}
            </div>
        </MainLayout>
    );
};

export const Security = () => {
    const [visitors, setVisitors] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', address: '', time_in: '', date: new Date().toISOString().split('T')[0] });

    const fetchVisitors = async () => {
        const res = await fetch('http://localhost:8000/visitors');
        if (res.ok) setVisitors(await res.json());
    };

    useEffect(() => { fetchVisitors(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:8000/visitors', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            fetchVisitors();
            setShowForm(false);
            setFormData({ name: '', address: '', time_in: '', date: new Date().toISOString().split('T')[0] });
        }
    };

    const handleCheckout = async (id) => {
        const timeOut = new Date().toLocaleTimeString();
        await fetch(`http://localhost:8000/visitors/${id}/checkout?time_out=${timeOut}`, {
            method: 'PUT'
        });
        fetchVisitors();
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
                        <input type="time" placeholder="Time In" value={formData.time_in} onChange={e => setFormData({ ...formData, time_in: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} required style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ddd' }} />
                        <button type="submit" style={{ background: 'var(--secondary)', color: 'white', padding: '0.8rem', borderRadius: '4px', border: 'none', cursor: 'pointer', gridColumn: 'span 2' }}>Register Entry</button>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f5f5f5' }}>
                        <tr>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Address</th>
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
                                <td style={{ padding: '1rem' }}>{v.date}</td>
                                <td style={{ padding: '1rem' }}>{v.time_in}</td>
                                <td style={{ padding: '1rem' }}>{v.time_out || '-'}</td>
                                <td style={{ padding: '1rem' }}>
                                    {!v.time_out && (
                                        <button onClick={() => handleCheckout(v.id)} style={{ background: '#fce8e6', color: '#c5221f', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}>Check Out</button>
                                    )}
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
