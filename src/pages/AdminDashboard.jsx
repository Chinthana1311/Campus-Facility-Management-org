import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/MainLayout';
import { Building2, Truck, Shield, PieChart, ClipboardList, PenTool } from 'lucide-react';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const menuItems = [
        { title: 'Infrastructure', icon: <Building2 size={32} />, path: '/admin/infrastructure', color: '#FEB61C', desc: 'Monitor classrooms, labs & equipment' },
        { title: 'Cleaning & Maintenance', icon: <PenTool size={32} />, path: '/admin/maintenance', color: '#FCC720', desc: 'Schedule tasks & track completion' },
        { title: 'Transport', icon: <Truck size={32} />, path: '/admin/transport', color: '#F98B75', desc: 'Bus routes & driver details' },
        { title: 'Security', icon: <Shield size={32} />, path: '/admin/security', color: '#fcd968', desc: 'Visitor entry system' },
        { title: 'Complaints', icon: <ClipboardList size={32} />, path: '/admin/complaints', color: '#fde18b', desc: 'Manage student complaints' },
        { title: 'Reports', icon: <PieChart size={32} />, path: '/admin/reports', color: '#FEB61C', desc: 'Statistics & facility usage' },
        { title: 'Login Info', icon: <Shield size={32} />, path: '/admin/login-info', color: '#f87171', desc: 'User credentials & history' },
    ];

    return (
        <MainLayout title="Admin Dashboard" withBg={true}>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem'
                }}
            >
                {menuItems.map((item) => (
                    <div
                        key={item.title}
                        className="card"
                        onClick={() => navigate(item.path)}
                        style={{
                            cursor: 'pointer',
                            borderLeft: `5px solid ${item.color}`,
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 8px 15px rgba(0,0,0,0.1)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                        }}
                    >
                        <div style={{ background: '#fff3d6', padding: '1rem', borderRadius: '50%', width: 'fit-content', color: 'var(--primary)' }}>
                            {item.icon}
                        </div>
                        <div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </MainLayout>
    );
};

export default AdminDashboard;
