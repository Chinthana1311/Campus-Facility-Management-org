import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [complaints, setComplaints] = useState([]);
    const [infrastructure, setInfrastructure] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [complaintsRes, infraRes] = await Promise.all([
                    fetch('http://127.0.0.1:8000/complaints'),
                    fetch('http://127.0.0.1:8000/infrastructure')
                ]);
                const complaintsData = await complaintsRes.json();
                const infraData = await infraRes.json();
                setComplaints(complaintsData);
                setInfrastructure(infraData);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const addComplaint = async (complaint) => {
        try {
            const response = await fetch('http://127.0.0.1:8000/complaints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...complaint,
                    status: 'Pending',
                    date: new Date().toISOString().split('T')[0]
                })
            });
            if (response.ok) {
                const newComplaint = await response.json();
                setComplaints([...complaints, newComplaint]);
                return true;
            } else {
                console.error("Failed to add complaint:", await response.text());
                return false;
            }
        } catch (error) {
            console.error("Error adding complaint:", error);
            return false;
        }
    };

    const updateComplaintStatus = async (id, status) => {
        try {
            const response = await fetch(`http://127.0.0.1:8000/complaints/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });

            if (response.ok) {
                const updatedComplaint = await response.json();
                setComplaints(complaints.map(c => c.id === id ? updatedComplaint : c));
                return true;
            } else {
                console.error("Failed to update complaint:", await response.text());
                return false;
            }
        } catch (error) {
            console.error("Error updating complaint:", error);
            return false;
        }
    };

    const deleteComplaint = async (id) => {
        try {
            const response = await fetch(`http://127.0.0.1:8000/complaints/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                setComplaints(complaints.filter(c => c.id !== id));
                return true;
            } else {
                console.error("Failed to delete complaint:", await response.text());
                return false;
            }
        } catch (error) {
            console.error("Error deleting complaint:", error);
            return false;
        }
    };

    const addInfrastructure = async (item) => {
        try {
            const response = await fetch('http://127.0.0.1:8000/infrastructure', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(item)
            });
            if (response.ok) {
                const newItem = await response.json();
                setInfrastructure([...infrastructure, newItem]);
                return true;
            } else {
                console.error("Failed to add infrastructure:", await response.text());
                return false;
            }
        } catch (error) {
            console.error("Error adding infrastructure:", error);
            return false;
        }
    };

    return (
        <DataContext.Provider value={{
            complaints,
            addComplaint,
            updateComplaintStatus,
            deleteComplaint,
            infrastructure,
            addInfrastructure,
            loading
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
