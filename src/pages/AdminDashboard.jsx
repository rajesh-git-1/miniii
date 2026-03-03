import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const AdminDashboard = () => {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = useSelector(state => state.auth.token);

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        try {
            // const response = await fetch('/api/admin/registrations', {
            //     headers: { 'Authorization': `Bearer ${token}` }
            const response = await fetch('http://localhost:5000/api/admin/registrations', { // <-- ADDED URL
                headers: { 'Authorization': `Bearer ${token}` }
            });

            const data = await response.json();
            if (data.success) setRegistrations(data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async (id, status) => {
        try {
            // const response = await fetch(`/api/admin/registrations/${id}`, {
            //     method: 'PUT',
            const response = await fetch(`http://localhost:5000/api/admin/registrations/${id}`, { // <-- ADDED URL
                method: 'PUT',
                // ... rest of the code
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });
            const data = await response.json();
            if (data.success) {
                // Remove from list immediately upon success
                setRegistrations(prev => prev.filter(r => r._id !== id));
            } else {
                alert(data.message);
            }
        } catch (err) {
            alert("Error reviewing registration");
        }
    };

    // Helper to render role-specific details in the table
    const renderDetails = (reg) => {
        switch (reg.role) {
            case 'Student':
                return `Roll: ${reg.rollNo || 'N/A'} | Class: ${reg.standard || 'N/A'}`;
            case 'Teacher':
                return `ID: ${reg.teacherId || 'N/A'} | Desig: ${reg.designation || 'N/A'}`;
            case 'Admin':
                return `Admin ID: ${reg.adminId || 'N/A'} | Access: ${reg.accessLevel || 'N/A'}`;
            case 'Principal':
                return `Principal ID: ${reg.principalId || 'N/A'} | Exp: ${reg.experience || 'N/A'}`;
            default:
                return 'No details provided';
        }
    };

    return (
        <div className="space-y-6">
            <div className="card">
                <h3 className="text-xl font-bold text-textMain mb-6 pb-2 border-b border-gray-100">
                    Pending User Registrations
                </h3>

                {loading ? (
                    <p className="text-gray-500 text-center py-4">Loading registrations...</p>
                ) : registrations.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                        <p className="text-gray-500 font-medium">No pending registrations found.</p>
                    </div>
                ) : (
                    <div className="table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Details</th>
                                    <th className="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {registrations.map(reg => (
                                    <tr key={reg._id}>
                                        <td>
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0">
                                                    {reg.profilePhotoUrl ? (
                                                        <img className="h-10 w-10 rounded-full object-cover" src={reg.profilePhotoUrl} alt="" />
                                                    ) : (
                                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20">
                                                            {reg.name.charAt(0)}
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-textMain">{reg.name}</div>
                                                    <div className="text-sm text-textMuted">{reg.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                ${reg.role === 'Teacher' ? 'bg-secondary/10 text-secondary' :
                                                    reg.role === 'Student' ? 'bg-accent/10 text-accent' :
                                                        reg.role === 'Admin' ? 'bg-primary/10 text-primary' :
                                                            'bg-orange-100 text-orange-800' // Principal
                                                }`}>
                                                {reg.role}
                                            </span>
                                        </td>
                                        <td>
                                            {renderDetails(reg)}
                                        </td>
                                        <td className="text-center space-x-2">
                                            <button
                                                onClick={() => handleReview(reg._id, 'Approved')}
                                                className="btn !py-1.5 !px-3 btn-accent text-xs"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleReview(reg._id, 'Rejected')}
                                                className="btn !py-1.5 !px-3 btn-danger text-xs"
                                            >
                                                Reject
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;