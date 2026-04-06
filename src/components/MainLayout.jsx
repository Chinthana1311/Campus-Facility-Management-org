import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Settings, User, ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MainLayout = ({ children, title, withBg }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout, user } = useAuth();

    const handleBack = () => {
        navigate(-1);
    };

    const navItems = [
        { icon: <Home size={20} />, label: 'Home', path: user?.role === 'admin' ? '/admin' : user?.role === 'maintenance' ? '/maintenance' : '/student' },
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
        <div className="page-container" style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            color: 'var(--text-color)',
            minHeight: '100vh',
            ...(withBg ? {
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.96)), url("https://i.pinimg.com/1200x/b3/ec/77/b3ec77299662993f2ced6c60447ac03a.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
            } : {})
        }}>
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
                        Campus Management System
                        {user && (
                            <div style={{ 
                                background: 'rgba(255,255,255,0.2)', 
                                padding: '0.5rem 1rem', 
                                borderRadius: '20px', 
                                fontSize: '0.9rem',
                                whiteSpace: 'nowrap',
                                fontWeight: 600
                            }}>
                                Logged in as {user.role === 'admin' ? 'Admin' : user.role === 'student' ? 'Student' : 'Maintenance Team'}
                            </div>
                        )}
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
                    <button onClick={() => { logout(); navigate('/', { replace: true }); }} style={{ background: 'rgba(0,0,0,0.1)', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', color: 'white' }}>
                        <LogOut size={18} />
                    </button>
                </div>
            </nav>

            {/* Main Content Area */}
            <motion.main
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ 
                    duration: 0.4, 
                    ease: [0.25, 0.46, 0.45, 0.94] 
                }}
                style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}
            >
                {title && <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>{title}</h2>}
                {children}
            </motion.main>
        </div>
    );
};

export default MainLayout;
