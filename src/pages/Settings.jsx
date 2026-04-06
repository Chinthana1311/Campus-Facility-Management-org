import React from 'react';
import MainLayout from '../components/MainLayout';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const Settings = () => {
    return (
        <MainLayout title="Settings">
            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid #eee' }}>
                    <div>
                        <h3 style={{ marginBottom: '0.5rem' }}>Appearance</h3>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Customize your interface theme (Dark mode temporarily disabled)</p>
                    </div>
                </div>

                <div style={{ padding: '1rem 0' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>About</h3>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Campus Facility Management System v1.0.0</p>
                </div>
            </div>
        </MainLayout>
    );
};

export default Settings;
