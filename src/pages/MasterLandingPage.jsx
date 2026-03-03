import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
// NOTE: Make sure 'setCredentials' matches the exact action name in your authSlice.js!
import { setCredentials, setSchoolId } from '../store/authSlice';

const MasterLandingPage = () => {
    const [schools, setSchools] = useState([]);
    const [selectedSchool, setSelectedSchool] = useState(null);
    const [selectedRole, setSelectedRole] = useState('Admin'); // Roles: Admin, Principal, Teacher, Student
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch(); // <-- Added Redux dispatcher

    useEffect(() => {
        const fetchSchools = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/schools');
                const result = await response.json();
                const data = Array.isArray(result) ? result : result.data;
                setSchools(data || []);
            } catch (err) {
                setError('Failed to load schools.');
            } finally {
                setLoading(false);
            }
        };
        fetchSchools();
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, school_id: selectedSchool._id, role: selectedRole })
            });
            const data = await response.json();

            if (response.ok) {
                // 1. Save to browser storage
                localStorage.setItem('token', data.token);
                if (data.user) localStorage.setItem('user', JSON.stringify(data.user));

                // 2. Sync with Redux so DashboardLayout lets you in!
                dispatch(setCredentials({ token: data.token, user: data.user }));

                // 3. Navigate to correct dashboard
                navigate(`/dashboard/${selectedRole.toLowerCase()}`);
            } else {
                setError(data.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Server connection failed.');
        }
    };

    const goToRegistration = () => {
        navigate(`/school/${selectedSchool._id}/register`, {
            state: { school: selectedSchool, role: selectedRole }
        });
    };

    if (loading) return <div className="app-layout items-center justify-center"><div className="spinner"></div></div>;

    return (
        <div className="app-layout items-center justify-center p-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-black text-primary mb-2">EduManager</h1>
                    <p className="text-textMuted">Select your institution to sign in</p>
                </div>

                {/* SCHOOL SELECTION */}
                <div className="card mb-6">
                    <label className="block text-xs font-bold uppercase tracking-widest text-primary mb-3">Institution</label>
                    <select
                        onChange={(e) => {
                            const school = schools.find(s => s._id === e.target.value);
                            setSelectedSchool(school);
                            if (school) dispatch(setSchoolId(school._id)); // Good practice to sync school choice
                        }}
                        className="form-input cursor-pointer"
                    >
                        <option value="">-- Select School --</option>
                        {schools.map(school => (
                            <option key={school._id} value={school._id}>{school.name}</option>
                        ))}
                    </select>
                </div>

                {/* LOGIN & ROLE SELECTION */}
                {selectedSchool && (
                    <div className="card animate-[modalSlideIn_0.5s_ease-out]">
                        <div className="text-center mb-6">
                            <h2 className="text-xl font-bold text-textMain">{selectedSchool.name}</h2>
                        </div>

                        {/* 4 Roles */}
                        <div className="flex bg-primary/5 p-1 rounded-sms mb-6 overflow-x-auto">
                            {['Admin', 'Principal', 'Teacher', 'Student'].map((role) => (
                                <button
                                    key={role}
                                    type="button"
                                    onClick={() => setSelectedRole(role)}
                                    className={`flex-1 py-2 px-2 text-xs font-bold rounded-md transition-all ${selectedRole === role ? 'bg-primary text-white shadow-soft' : 'text-textMuted hover:text-textMain'
                                        }`}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleLogin} className="space-y-4">
                            {error && <p className="text-red-600 text-xs text-center font-medium bg-red-50 py-2 rounded-md border border-red-200">{error}</p>}
                            <input type="email" placeholder={`${selectedRole} Email`} value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" required />
                            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" required />
                            <button type="submit" className="btn btn-primary w-full shadow-lg">Sign In</button>
                        </form>

                        {/* REGISTRATION REDIRECT BUTTON */}
                        <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                            <p className="text-sm text-textMuted mb-3">New to this institution?</p>
                            <button type="button"
                                onClick={goToRegistration}
                                className="btn btn-primary-outline w-full"
                            >
                                Register as {selectedRole}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MasterLandingPage;