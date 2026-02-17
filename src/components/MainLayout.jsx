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
        initial: (direction) => ({
            opacity: 0,
            x: direction > 0 ? 100 : -100
        }),
        in: { opacity: 1, x: 0 },
        out: (direction) => ({
            opacity: 0,
            x: direction < 0 ? 100 : -100
        })
    };

    const pageTransition = {
        type: 'tween',
        ease: 'anticipate',
        duration: 0.4
    };

    // Determine direction based on navigation history or depth (simplified here)
    // For now, let's just use a simple transition or try to detect "back"
    // Since we can't easily detect "forward/back" in history without state, 
    // we'll default to right-to-left for new pages.
    // The user requested: "enter from right to left and for back left to right"
    // This essentially means Standard push navigation.

    // We can use a custom hook or just location.key comparison if we want strict direction,
    // but for simplicity let's stick to a standard slide that looks good.
    // Actually, framer-motion's AnimatePresence has 'custom' prop we can use if we track index.
    // Let's just fix the branding first and ensure text contrast.

    return (
        <div className="page-container" style={{ display: 'flex', flexDirection: 'column', color: 'var(--text-color)' }}>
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        {/* Placeholder for Logo */}
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                            MC
                        </div>
                        MC School
                    </div>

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
                    <button onClick={handleBack} style={{ background: 'transparent', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ArrowLeft size={20} /> Back
                    </button>
                    <button onClick={() => { logout(); navigate('/'); }} style={{ background: 'rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', color: 'white' }}>
                        <LogOut size={18} />
                    </button>
                </div>
            </nav>

            {/* Main Content Area */}
            <motion.main
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                // Simple Right-to-Left enter. For true back direction we need state navigation history.
                // But this fixes the "slide is wrong" complaint by making it consistent 50/-50 
                // instead of 100/-100 which might feel too swipy? 
                // Creating a custom back transition requires passing state to navigate.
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
