import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ArrowRight, ArrowLeft, Mail, KeyRound } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: '',
        name: '',
        grade: '',
        section: '',
        role: 'student'
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const containerVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, x: -50, transition: { duration: 0.3 } }
    };

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/register/request-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            if (response.ok) {
                setSuccess('OTP sent to ' + email);
                setTimeout(() => {
                    setSuccess('');
                    setStep(2);
                }, 1500);
            } else {
                const data = await response.json().catch(() => null);
                setError(data?.detail || 'Failed to send OTP');
            }
        } catch (err) {
            setError('Failed to connect to server.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/register/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp })
            });
            if (response.ok) {
                setSuccess('OTP Verified!');
                setTimeout(() => {
                    setSuccess('');
                    setStep(3);
                }, 1500);
            } else {
                setError('Invalid OTP. Please try again.');
            }
        } catch (err) {
            setError('Failed to connect to server.');
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const payload = {
                username: formData.username,
                password: formData.password,
                name: formData.name,
                role: formData.role,
                grade: formData.role === 'student' ? formData.grade : null,
                section: formData.role === 'student' ? formData.section : null,
                email: email
            };

            const response = await fetch('http://localhost:8000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                setSuccess('Registration successful! Redirecting to login...');
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else {
                const data = await response.json().catch(() => null);
                setError(data?.detail || 'Registration failed');
            }
        } catch (err) {
            setError('Failed to connect to server.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = { width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid var(--card-border)', background: 'var(--bg-color)', color: 'var(--text-color)' };
    const labelStyle = { display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-color)' };
    const btnStyle = {
        marginTop: '1.5rem', padding: '1rem', background: 'var(--primary)', color: 'white', fontWeight: 'bold', 
        borderRadius: '6px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', 
        border: 'none', cursor: 'pointer', width: '100%'
    };

    return (
        <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundImage: 'url("https://i.pinimg.com/1200x/b3/ec/77/b3ec77299662993f2ced6c60447ac03a.jpg")', backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh' }}>
            <AnimatePresence mode="wait">
                <motion.div
                    key="register-form"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="card"
                    style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <button onClick={() => navigate('/')} style={{ background: 'none', color: 'var(--text-color)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <ArrowLeft size={18} /> Back
                        </button>
                        <h2 style={{ flex: 1, textAlign: 'center', color: 'var(--text-color)' }}>Student Registration</h2>
                    </div>

                    {error && <div style={{ padding: '0.8rem', background: '#fee2e2', color: '#b91c1c', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}
                    {success && <div style={{ padding: '0.8rem', background: '#dcfce7', color: '#166534', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.9rem' }}>{success}</div>}

                    {step === 1 && (
                        <form onSubmit={handleSendOTP} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <p style={{ color: 'var(--text-color)', marginBottom: '1rem', fontSize: '0.95rem' }}>Enter your email address to receive a one-time verification password.</p>
                            <div>
                                <label style={labelStyle}>Email Address</label>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
                                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ ...inputStyle, paddingLeft: '2.5rem' }} placeholder="student@example.com" />
                                </div>
                            </div>
                            <button type="submit" disabled={loading} style={{ ...btnStyle, opacity: loading ? 0.7 : 1 }}>
                                {loading ? 'Sending...' : 'Send OTP'} <ArrowRight size={18} />
                            </button>
                        </form>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <p style={{ color: 'var(--text-color)', marginBottom: '1rem', fontSize: '0.95rem' }}>Enter the 6-digit OTP sent to <strong>{email}</strong>.</p>
                            <div>
                                <label style={labelStyle}>One-Time Password</label>
                                <div style={{ position: 'relative' }}>
                                    <KeyRound size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
                                    <input type="text" required value={otp} onChange={(e) => setOtp(e.target.value)} style={{ ...inputStyle, paddingLeft: '2.5rem', letterSpacing: '4px', fontSize: '1.2rem', textAlign: 'center' }} placeholder="XXXXXX" maxLength={6} />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="button" onClick={() => setStep(1)} style={{ padding: '1rem', background: 'var(--bg-color)', color: 'var(--text-color)', border: '1px solid var(--card-border)', borderRadius: '6px', cursor: 'pointer', flex: 1 }}>Back</button>
                                <button type="submit" disabled={loading} style={{ ...btnStyle, marginTop: 0, flex: 2, opacity: loading ? 0.7 : 1 }}>
                                    {loading ? 'Verifying...' : 'Verify OTP'}
                                </button>
                            </div>
                        </form>
                    )}

                    {step === 3 && (
                        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={labelStyle}>Full Name</label>
                                <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={inputStyle} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={labelStyle}>Grade</label>
                                    <input type="text" placeholder="e.g. 10" value={formData.grade} onChange={(e) => setFormData({ ...formData, grade: e.target.value })} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={labelStyle}>Section</label>
                                    <input type="text" placeholder="e.g. A" value={formData.section} onChange={(e) => setFormData({ ...formData, section: e.target.value })} style={inputStyle} />
                                </div>
                            </div>

                            <div>
                                <label style={labelStyle}>Username</label>
                                <input type="text" required value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} style={inputStyle} />
                            </div>

                            <div>
                                <label style={labelStyle}>New Password</label>
                                <input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} style={inputStyle} />
                            </div>

                            <div>
                                <label style={labelStyle}>Confirm Password</label>
                                <input type="password" required value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} style={inputStyle} />
                            </div>

                            <button type="submit" disabled={loading} style={{ ...btnStyle, opacity: loading ? 0.7 : 1 }}>
                                {loading ? 'Registering...' : 'Complete Registration'} <User size={18} />
                            </button>
                        </form>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default Register;
