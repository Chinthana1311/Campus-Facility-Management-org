import React from 'react';
import MainLayout from '../../components/MainLayout';
import { Server, Database, Globe, Shield, HardDrive, Users, Bus, FileText, Wrench, AlertCircle } from 'lucide-react';

const Architecture = () => {
    return (
        <MainLayout title="System Architecture">
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Campus Facility Management Architecture</h2>
                <p style={{ color: '#666', marginBottom: '2rem' }}>
                    This application follows a client-server architecture with a React frontend and FastAPI backend.
                </p>

                {/* Architecture Diagram */}
                <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    gap: '1rem',
                    padding: '2rem',
                    background: 'var(--card-bg)',
                    borderRadius: '8px',
                    marginBottom: '2rem'
                }}>
                    {/* Frontend Layer */}
                    <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '1rem',
                        padding: '1rem 2rem',
                        background: '#4CAF50',
                        color: 'white',
                        borderRadius: '8px',
                        width: '300px',
                        justifyContent: 'center'
                    }}>
                        <Globe size={24} />
                        <div>
                            <strong>Frontend (Client)</strong>
                            <p style={{ fontSize: '0.8rem', margin: 0 }}>React + Vite</p>
                        </div>
                    </div>

                    {/* Arrow */}
                    <div style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>↓ API (REST) ↑</div>

                    {/* Backend Layer */}
                    <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '1rem',
                        padding: '1rem 2rem',
                        background: '#2196F3',
                        color: 'white',
                        borderRadius: '8px',
                        width: '300px',
                        justifyContent: 'center'
                    }}>
                        <Server size={24} />
                        <div>
                            <strong>Backend (Server)</strong>
                            <p style={{ fontSize: '0.8rem', margin: 0 }}>FastAPI (Python)</p>
                        </div>
                    </div>

                    {/* Arrow */}
                    <div style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>↓ SQL ↑</div>

                    {/* Database Layer */}
                    <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '1rem',
                        padding: '1rem 2rem',
                        background: '#FF9800',
                        color: 'white',
                        borderRadius: '8px',
                        width: '300px',
                        justifyContent: 'center'
                    }}>
                        <Database size={24} />
                        <div>
                            <strong>Database</strong>
                            <p style={{ fontSize: '0.8rem', margin: 0 }}>PostgreSQL</p>
                        </div>
                    </div>
                </div>

                {/* Technology Stack */}
                <h3 style={{ marginBottom: '1rem' }}>Technology Stack</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                    <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <Globe size={20} color="#61DAFB" />
                            <strong>Frontend</strong>
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#666', fontSize: '0.9rem' }}>
                            <li>React 18</li>
                            <li>Vite (Build Tool)</li>
                            <li>React Router</li>
                            <li>Context API (State)</li>
                            <li>Lucide React (Icons)</li>
                        </ul>
                    </div>

                    <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <Server size={20} color="#FF6F00" />
                            <strong>Backend</strong>
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#666', fontSize: '0.9rem' }}>
                            <li>FastAPI</li>
                            <li>Uvicorn (ASGI Server)</li>
                            <li>Pydantic (Validation)</li>
                            <li>SQLAlchemy (ORM)</li>
                            <li>CORS Middleware</li>
                        </ul>
                    </div>

                    <div className="card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <Database size={20} color="#336791" />
                            <strong>Database</strong>
                        </div>
                        <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#666', fontSize: '0.9rem' }}>
                            <li>PostgreSQL</li>
                            <li>SQLAlchemy ORM</li>
                            <li>Migrations Support</li>
                            <li>ACID Compliant</li>
                        </ul>
                    </div>
                </div>

                {/* System Components */}
                <h3 style={{ marginBottom: '1rem' }}>System Modules</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <Users size={32} color="var(--primary)" style={{ marginBottom: '0.5rem' }} />
                        <strong>User Management</strong>
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>Admin & Student Roles</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <AlertCircle size={32} color="#f44336" style={{ marginBottom: '0.5rem' }} />
                        <strong>Complaints</strong>
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>Issue Tracking</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <HardDrive size={32} color="#9C27B0" style={{ marginBottom: '0.5rem' }} />
                        <strong>Infrastructure</strong>
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>Rooms & Labs</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <Wrench size={32} color="#FF9800" style={{ marginBottom: '0.5rem' }} />
                        <strong>Maintenance</strong>
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>Schedules & Tasks</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <Bus size={32} color="#2196F3" style={{ marginBottom: '0.5rem' }} />
                        <strong>Transport</strong>
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>Bus Routes</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <Shield size={32} color="#4CAF50" style={{ marginBottom: '0.5rem' }} />
                        <strong>Security</strong>
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>Visitor Management</p>
                    </div>

                    <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                        <FileText size={32} color="#00BCD4" style={{ marginBottom: '0.5rem' }} />
                        <strong>Transactions</strong>
                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>Financial Records</p>
                    </div>
                </div>
            </div>

            {/* API Documentation Link */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>API Documentation</h3>
                <p style={{ color: '#666', marginBottom: '1rem' }}>
                    The backend provides an interactive API documentation using Swagger UI.
                </p>
                <a 
                    href="http://localhost:8000/docs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem',
                        padding: '0.8rem 1.5rem',
                        background: 'var(--primary)',
                        color: 'white',
                        borderRadius: '6px',
                        textDecoration: 'none'
                    }}
                >
                    <FileText size={18} />
                    Open API Documentation
                </a>
            </div>
        </MainLayout>
    );
};

export default Architecture;

