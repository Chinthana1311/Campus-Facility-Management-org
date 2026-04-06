import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

const Login = () => {
    const [role, setRole] = useState(null); // 'admin' or 'student'
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [direction, setDirection] = useState(1);
    const { login, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') navigate('/admin', { replace: true });
            else if (user.role === 'maintenance') navigate('/maintenance', { replace: true });
            else navigate('/student', { replace: true });
        }
    }, [user, navigate]);

    // Forgot Password State
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [forgotStep, setForgotStep] = useState(1);
    const [forgotEmail, setForgotEmail] = useState('');
    const [forgotOtp, setForgotOtp] = useState('');
    const [forgotNewPassword, setForgotNewPassword] = useState('');
    const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
    const [forgotLoading, setForgotLoading] = useState(false);
    const [forgotMessage, setForgotMessage] = useState({ type: '', text: '' });

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // pass the role selected in the UI to the backend to enforce restrictions
            const result = await login(username, password, role);

            if (result.success) {
                const { role } = result.data;
                if (role === 'admin') {
                    navigate('/admin', { replace: true });
                } else if (role === 'maintenance') {
                    navigate('/maintenance', { replace: true });
                } else {
                    navigate('/student', { replace: true });
                }
            } else {
                setError(result.error || 'Invalid credentials');
            }
        } catch (err) {
            setError('An unexpected error occurred');
        }
    };

    const containerVariants = {
        hidden: (dir) => ({ opacity: 0, x: dir > 0 ? 30 : -30 }),
        visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
        exit: (dir) => ({ opacity: 0, x: dir > 0 ? -30 : 30, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } })
    };

    const handleRequestOtp = async (e) => {
        e.preventDefault();
        setForgotLoading(true);
        setForgotMessage({ type: '', text: '' });
        try {
            const res = await fetch('http://localhost:8000/forgot-password/request-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail })
            });
            const data = await res.json();
            if (res.ok) {
                setForgotMessage({ type: 'success', text: 'OTP sent to your email.' });
                setForgotStep(2);
            } else {
                setForgotMessage({ type: 'error', text: data.detail || 'User not found.' });
            }
        } catch (error) {
            setForgotMessage({ type: 'error', text: 'Network error.' });
        } finally {
            setForgotLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (forgotNewPassword !== forgotConfirmPassword) {
            setForgotMessage({ type: 'error', text: 'Passwords do not match.' });
            return;
        }
        setForgotLoading(true);
        setForgotMessage({ type: '', text: '' });
        try {
            const res = await fetch('http://localhost:8000/forgot-password/reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail, otp: forgotOtp, new_password: forgotNewPassword })
            });
            const data = await res.json();
            if (res.ok) {
                setForgotMessage({ type: 'success', text: 'Password reset successfully. You can now login.' });
                setTimeout(() => {
                    setIsForgotPassword(false);
                    setForgotStep(1);
                    setForgotEmail('');
                    setForgotOtp('');
                    setForgotNewPassword('');
                    setForgotConfirmPassword('');
                    setForgotMessage({ type: '', text: '' });
                }, 3000);
            } else {
                setForgotMessage({ type: 'error', text: data.detail || 'Failed to reset password.' });
            }
        } catch (error) {
            setForgotMessage({ type: 'error', text: 'Network error.' });
        } finally {
            setForgotLoading(false);
        }
    };

    return (
        <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundImage: 'url("https://i.pinimg.com/1200x/b3/ec/77/b3ec77299662993f2ced6c60447ac03a.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh' }}>

            <AnimatePresence mode="wait">
                {isForgotPassword ? (
                    <motion.div
                        key="forgot-password"
                        custom={direction}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="card"
                        style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', background: 'rgba(255, 255, 255, 0.95)' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <button onClick={() => { setIsForgotPassword(false); setForgotStep(1); setForgotMessage({type: '', text: ''}); }} style={{ background: 'none', color: '#666', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <ArrowLeft size={18} /> Back
                            </button>
                            <h2 style={{ flex: 1, textAlign: 'center', color: 'var(--text-dark)' }}>Forgot Password</h2>
                        </div>

                        {forgotMessage.text && (
                            <div style={{ padding: '0.8rem', marginBottom: '1rem', borderRadius: '6px', textAlign: 'center', fontSize: '0.9rem', background: forgotMessage.type === 'success' ? '#dcfce7' : '#fee2e2', color: forgotMessage.type === 'success' ? '#166534' : '#991b1b' }}>
                                {forgotMessage.text}
                            </div>
                        )}

                        {forgotStep === 1 ? (
                            <form onSubmit={handleRequestOtp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Username or Email</label>
                                    <input
                                        type="text"
                                        value={forgotEmail}
                                        onChange={(e) => setForgotEmail(e.target.value)}
                                        placeholder="Enter your registered username or email"
                                        required
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={forgotLoading}
                                    style={{ marginTop: '1rem', padding: '1rem', background: 'var(--primary)', color: 'white', fontWeight: 'bold', borderRadius: '6px', border: 'none', cursor: forgotLoading ? 'not-allowed' : 'pointer' }}
                                >
                                    {forgotLoading ? 'Sending...' : 'Request OTP'}
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Enter OTP</label>
                                    <input
                                        type="text"
                                        value={forgotOtp}
                                        onChange={(e) => setForgotOtp(e.target.value)}
                                        placeholder="Enter 6-digit OTP"
                                        required
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd', letterSpacing: '2px' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>New Password</label>
                                    <input
                                        type="password"
                                        value={forgotNewPassword}
                                        onChange={(e) => setForgotNewPassword(e.target.value)}
                                        placeholder="Enter new password"
                                        required
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Confirm Password</label>
                                    <input
                                        type="password"
                                        value={forgotConfirmPassword}
                                        onChange={(e) => setForgotConfirmPassword(e.target.value)}
                                        placeholder="Confirm new password"
                                        required
                                        style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={forgotLoading}
                                    style={{ marginTop: '1rem', padding: '1rem', background: 'var(--primary)', color: 'white', fontWeight: 'bold', borderRadius: '6px', border: 'none', cursor: forgotLoading ? 'not-allowed' : 'pointer' }}
                                >
                                    {forgotLoading ? 'Resetting...' : 'Reset Password'}
                                </button>
                            </form>
                        )}
                    </motion.div>
                ) : !role ? (
                    <motion.div
                        key="role-selection"
                        custom={direction}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="card"
                        style={{ width: '100%', maxWidth: '700px', textAlign: 'center', padding: '3rem', background: 'rgba(255, 255, 255, 0.85)' }}
                    >
                        <h1 style={{ marginBottom: '2rem', color: 'black' }}>Welcome to CMS</h1>
                        {/* Replaced Title */}
                        <p style={{ marginBottom: '2rem', color: '#666' }}>Select your portal to continue</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)', gap: '1rem' }}>
                            <button
                                onClick={() => { setDirection(1); setRole('admin'); }}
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
                                onClick={() => { setDirection(1); setRole('student'); }}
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

                            <button
                                onClick={() => { setDirection(1); setRole('maintenance'); }}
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
                                <span style={{ fontWeight: 'bold', color: 'var(--text-light)' }}>Maintain</span>
                            </button>
                        </div>
                    </motion.div>
                ) : (
                        <motion.div
                            key="login-form"
                            custom={direction}
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="card"
                            style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', background: 'rgba(255, 255, 255, 0.95)' }}
                        >
                            <h2 style={{ textAlign: 'center', color: '#444', fontWeight: 500, fontSize: '1.4rem', marginBottom: '1.5rem' }}>
                                Log in as {role === 'admin' ? 'Admin' : role === 'student' ? 'Student' : 'Maintenance Team'}
                            </h2>
                            <button onClick={() => { setDirection(-1); setRole(null); setError(''); }} style={{ background: 'none', color: '#666', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                <ArrowLeft size={18} /> Back
                            </button>

                        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter your username"
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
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

                            <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
                                <span onClick={() => setIsForgotPassword(true)} style={{ color: 'var(--primary)', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 'bold' }}>Forgot Password?</span>
                            </div>

                            {role === 'student' && (
                                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                                        New student? <span onClick={() => navigate('/register')} style={{ color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer' }}>Register here</span>
                                    </p>
                                </div>
                            )}

                            {role === 'maintenance' && (
                                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                                        New member? <span onClick={() => navigate('/maintenance/register')} style={{ color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer' }}>Register here</span>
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
