import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Settings, User, ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MainLayout = ({ children, title }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, user } = useAuth();

    const handleBack = () => {
        navigate(-1);
    };

    const navItems = [
        { icon: <Home size={20} />, label: 'Home', path: user?.role === 'admin' ? '/admin' : '/student' },
        { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
        { icon: <User size={20} />, label: 'Profile', path: '/profile' },
    ];

    const pageVariants = {
        initial: { opacity: 0, x: 100 },
        in: { opacity: 1, x: 0 },
        out: { opacity: 0, x: -100 }
    };

    const pageTransition = {
        type: 'tween',
        ease: 'anticipate',
        duration: 0.4
    };

    return (
        <div className="page-container" style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Navigation Bar */}
            <nav style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem 2rem',
                background: 'var(--primary)',
                color: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                zIndex: 10
            }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {navItems.map((item) => (
                        <div
                            key={item.label}
                            onClick={() => navigate(item.path)}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', opacity: location.pathname === item.path ? 1 : 0.8 }}
                        >
                            {item.icon}
                            <span style={{ fontWeight: 500 }}>{item.label}</span>
                        </div>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <button onClick={handleBack} style={{ background: 'transparent', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ArrowLeft size={20} /> Back
                    </button>
                    <button onClick={() => { logout(); navigate('/'); }} style={{ background: 'rgba(0,0,0,0.1)', padding: '0.5rem', borderRadius: '50%', color: 'white' }}>
                        <LogOut size={18} />
                    </button>
                </div>
            </nav>

            {/* Main Content Area */}
            <motion.main
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
                style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}
            >
                {title && <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>{title}</h2>}
                {children}
            </motion.main>
        </div>
    );
};

export default MainLayout;
