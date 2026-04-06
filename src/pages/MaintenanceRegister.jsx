import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const MaintenanceRegister = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [resendMessage, setResendMessage] = useState('');
    const navigate = useNavigate();

    const handleRequestOTP = async (e, isResend = false) => {
        if (e) e.preventDefault();
        setError('');
        setResendMessage('');
        try {
            const res = await fetch('http://localhost:8000/maintenance/request-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            if (res.ok) {
                if (isResend) {
                    setResendMessage('OTP resent successfully!');
                    setTimeout(() => setResendMessage(''), 3000);
                } else {
                    setStep(2);
                }
            } else {
                setError('Failed to request OTP');
            }
        } catch (err) {
            setError('Server error');
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch('http://localhost:8000/maintenance/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp })
            });
            if (res.ok) {
                setStep(3);
            } else {
                setError('Invalid OTP');
            }
        } catch (err) {
            setError('Server error');
        }
    };

    const handleSetPassword = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }
        try {
            const res = await fetch('http://localhost:8000/maintenance/set-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            if (res.ok) {
                alert('Registration successful! Please login.');
                navigate('/');
            } else {
                const data = await res.json();
                setError(data.detail || 'Registration failed');
            }
        } catch (err) {
            setError('Server error');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, y: -50, transition: { duration: 0.3 } }
    };

    return (
        <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundImage: 'url("https://i.pinimg.com/1200x/b3/ec/77/b3ec77299662993f2ced6c60447ac03a.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh' }}>
            <AnimatePresence mode="wait">
                <motion.div
                    key="step-form"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="card"
                    style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}
                >
                    <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--text-light)' }}>
                        Maintenance Registration
                    </h2>

                    {step === 1 && (
                        <form onSubmit={handleRequestOTP} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>
                            {error && <p style={{ color: 'red', fontSize: '0.9rem', textAlign: 'center' }}>{error}</p>}
                            <button type="submit" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--primary)', color: 'white', fontWeight: 'bold', borderRadius: '6px', cursor: 'pointer', border: 'none' }}>
                                Request OTP
                            </button>
                            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', cursor: 'pointer', color: 'var(--primary)' }} onClick={() => navigate('/')}>Back to Login</p>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666' }}>OTP sent to {email}</p>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Enter OTP</label>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="Enter OTP"
                                    required
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>
                            {error && <p style={{ color: 'red', fontSize: '0.9rem', textAlign: 'center' }}>{error}</p>}
                            <button type="submit" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--primary)', color: 'white', fontWeight: 'bold', borderRadius: '6px', cursor: 'pointer', border: 'none' }}>
                                Verify OTP
                            </button>
                            <button type="button" onClick={(e) => handleRequestOTP(null, true)} style={{ marginTop: '0.5rem', padding: '1rem', background: 'transparent', color: 'var(--primary)', fontWeight: 'bold', borderRadius: '6px', cursor: 'pointer', border: '1px solid var(--primary)' }}>
                                Resend OTP
                            </button>
                            {resendMessage && <p style={{ color: 'green', fontSize: '0.9rem', textAlign: 'center' }}>{resendMessage}</p>}
                        </form>
                    )}

                    {step === 3 && (
                        <form onSubmit={handleSetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Set Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    required
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm Password"
                                    required
                                    style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                                />
                            </div>
                            {error && <p style={{ color: 'red', fontSize: '0.9rem', textAlign: 'center' }}>{error}</p>}
                            <button type="submit" style={{ marginTop: '1rem', padding: '1rem', background: 'var(--primary)', color: 'white', fontWeight: 'bold', borderRadius: '6px', cursor: 'pointer', border: 'none' }}>
                                Complete Registration
                            </button>
                        </form>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default MaintenanceRegister;
