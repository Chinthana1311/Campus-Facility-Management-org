import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

const Login = () => {
    const [role, setRole] = useState(null); // 'admin' or 'student'
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const result = await login(username, password);

            if (result.success) {
                const { role } = result.data;
                if (role === 'admin') {
                    navigate('/admin');
                } else {
                    navigate('/student');
                }
            } else {
                setError(result.error || 'Invalid credentials');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, x: 50, transition: { duration: 0.3 } }
    };

    return (
        <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(135deg, var(--secondary), var(--primary))' }}>

            <AnimatePresence mode="wait">
                {!role ? (
                    <motion.div
                        key="role-selection"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="card"
                        style={{ width: '100%', maxWidth: '500px', textAlign: 'center', padding: '3rem' }}
                    >
                        <h1 style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>Welcome to MC</h1>
                        {/* Replaced Title */}
                        <p style={{ marginBottom: '2rem', color: '#666' }}>Select your portal to continue</p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <button
                                onClick={() => setRole('admin')}
                                style={{
                                    padding: '2rem',
                                    borderRadius: '12px',
                                    background: 'var(--bg-light)',
                                    border: '2px solid transparent',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    transition: 'transform 0.2s',
                                    cursor: 'pointer'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <ShieldCheck size={48} color="var(--primary)" />
                                <span style={{ fontWeight: 'bold', color: 'var(--text-light)' }}>Admin</span>
                            </button>

                            <button
                                onClick={() => setRole('student')}
                                style={{
                                    padding: '2rem',
                                    borderRadius: '12px',
                                    background: 'var(--bg-light)',
                                    border: '2px solid transparent',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    transition: 'transform 0.2s',
                                    cursor: 'pointer'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <User size={48} color="var(--primary)" />
                                <span style={{ fontWeight: 'bold', color: 'var(--text-light)' }}>Student</span>
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="login-form"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="card"
                        style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <button onClick={() => { setRole(null); setError(''); }} style={{ background: 'none', color: '#666', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ArrowLeft size={18} /> Back
                            </button>
                            <h2 style={{ flex: 1, textAlign: 'center', color: 'var(--text-light)' }}>{role === 'admin' ? 'Admin' : 'Student'} Login</h2>
                        </div>

                        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder={role === 'admin' ? 'Admin321' : 'Student'}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder={role === 'admin' ? 'adminuser' : 'student'}
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>

                            {error && <p style={{ color: 'red', fontSize: '0.9rem', textAlign: 'center' }}>{error}</p>}

                            <button
                                type="submit"
                                style={{
                                    marginTop: '1rem',
                                    padding: '1rem',
                                    background: 'var(--primary)',
                                    color: 'white',
                                    fontWeight: 'bold',
                                    borderRadius: '6px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                Login <ArrowRight size={18} />
                            </button>

                            {role === 'student' && (
                                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                                        New student? <span onClick={() => navigate('/register')} style={{ color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer' }}>Register here</span>
                                    </p>
                                </div>
                            )}

                            <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
                                <p style={{ fontSize: '0.8rem', color: '#888' }}>
                                    Or login with <span style={{ color: '#4285F4', fontWeight: 'bold', cursor: 'pointer' }}>Google</span>
                                </p>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Login;
