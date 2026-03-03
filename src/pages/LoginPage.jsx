import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials, authStart, authFailure, selectCurrentSchoolId } from '../store/authSlice';

const LoginPage = () => {
    const { schoolCode } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    // In a real app, map schoolCode (subdomain or code) to school_id if necessary
    const school_id = useSelector(selectCurrentSchoolId) || schoolCode;

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [localError, setLocalError] = useState('');
    const { isLoading } = useSelector(state => state.auth || { isLoading: false });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError('');
        dispatch(authStart());

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                    school_id // tenant context passed explicitly
                })
            });

            const data = await response.json();

            if (data.success) {
                dispatch(setCredentials({
                    user: data.user,
                    token: data.token,
                    school_id: data.user.school_id
                }));

                // Route dynamically based on role
                const roleStr = data.user.role.toLowerCase();
                navigate(`/dashboard/${roleStr}`);
            } else {
                setLocalError(data.message || 'Login failed');
                dispatch(authFailure(data.message));
            }
        } catch (err) {
            setLocalError('Network error connecting to login service.');
            dispatch(authFailure('Network error'));
        }
    };

    return (
        <div className="min-h-screen app-layout items-center justify-center p-4">
            <div className="card w-full max-w-md space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Sign in to your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        School Portal: <span className="font-semibold text-primary uppercase">{schoolCode}</span>
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {localError && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-sm text-red-700">
                            {localError}
                        </div>
                    )}

                    <div className="rounded-md shadow-sm space-y-4">
                        <div>
                            <label className="form-label" htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="form-input"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="form-label" htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="form-input"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`btn btn-primary w-full ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isLoading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </div>
                </form>

                <div className="text-center">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link to={`/school/${schoolCode}/register`} className="font-medium text-primary hover:text-primary-hover transition-colors">
                            Register here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
