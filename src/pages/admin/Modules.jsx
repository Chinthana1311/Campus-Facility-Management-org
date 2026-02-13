import React from 'react';
import MainLayout from '../../components/MainLayout';

export const Maintenance = () => (
    <MainLayout title="Cleaning & Maintenance">
        <div className="card">
            <h3>Scheduled Tasks</h3>
            <p style={{ color: '#666', marginTop: '1rem' }}>Maintenance schedule tracking module...</p>
        </div>
    </MainLayout>
);

export const Transport = () => (
    <MainLayout title="Transport Management">
        <div className="card">
            <h3>Active Fleets</h3>
            <p style={{ color: '#666', marginTop: '1rem' }}>Bus routes and driver tracking module...</p>
        </div>
    </MainLayout>
);

export const Security = () => (
    <MainLayout title="Security Management">
        <div className="card">
            <h3>Visitor Entry</h3>
            <p style={{ color: '#666', marginTop: '1rem' }}>Visitor log and gate pass system...</p>
        </div>
    </MainLayout>
);

export const Reports = () => (
    <MainLayout title="Reports & Analytics">
        <div className="card">
            <h3>Facility Usage Stats</h3>
            <p style={{ color: '#666', marginTop: '1rem' }}>Graphical dashboard placeholders...</p>
        </div>
    </MainLayout>
);
