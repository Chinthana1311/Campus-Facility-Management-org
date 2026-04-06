import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = async (username, password, expected_role) => {
        try {
            const response = await fetch('http://localhost:8000/token', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password, expected_role })
            });

            if (response.ok) {
                const data = await response.json();
                setUser(data);
                return { success: true, data };
            }
            const errorData = await response.json().catch(() => null);
            return { success: false, error: errorData?.detail || 'Invalid credentials' };
        } catch (error) {
            console.error("Login failed:", error);
            return { success: false, error: 'Failed to connect to server. Please ensure backend is running.' };
        }
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
