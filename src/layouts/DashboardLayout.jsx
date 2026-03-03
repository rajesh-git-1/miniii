import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, selectCurrentUser } from '../store/authSlice';

const DashboardLayout = () => {
    const user = useSelector(selectCurrentUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    // Define links based on Role
    const getSidebarLinks = () => {
        const role = user?.role?.toLowerCase();
        const basePath = `/dashboard/${role}`;

        let links = [
            { name: 'Dashboard', path: basePath, icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
        ];

        if (role === 'admin') {
            links.push(
                { name: 'Registrations', path: `${basePath}/registrations`, icon: 'M18 9v3m-3-3v3m6-3v3M4 12h8m-8 4h8m-8 4h8m-8-8a2 2 0 114 0 2 2 0 01-4 0z' },
                { name: 'Assets & Fees', path: `${basePath}/assets`, icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
            );
        }
        // Expand for other roles if needed
        return links;
    };

    const navLinks = getSidebarLinks();

    if (!user) {
        // Should be handled by ProtectedRoute component, but fallback here
        return <div>Loading or not authorized...</div>;
    }

    return (
        <div className="app-layout">
            {/* Sidebar */}
            <aside className="sidebar md:translate-x-0 hidden md:flex">
                <div className="h-16 flex items-center justify-center border-b border-gray-100 mb-6">
                    <h2 className="text-xl font-bold text-primary tracking-wider">SMS Portal</h2>
                </div>
                <nav className="flex-1 space-y-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`nav-item ${location.pathname === link.path ? 'nav-item-active' : ''}`}
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={link.icon} />
                            </svg>
                            <span>{link.name}</span>
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="main-content flex flex-col min-h-screen overflow-hidden">
                {/* Top Navbar */}
                <header className="top-navbar">
                    <div className="flex items-center">
                        <h1 className="text-xl font-semibold text-textMain capitalize">{user.role} Dashboard</h1>
                    </div>
                    <div className="flex items-center space-x-6">
                        <Link
                            to="/profile"
                            className="flex items-center space-x-3 text-sm font-medium text-textMain hover:text-primary transition-colors"
                        >
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
                                {user.profilePhotoUrl ? (
                                    <img src={user.profilePhotoUrl} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-primary font-bold">{user.name.charAt(0)}</span>
                                )}
                            </div>
                            <span className="hidden sm:inline-block">{user.name}</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="text-gray-500 hover:text-red-600 font-medium text-sm flex items-center space-x-1 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            <span className="hidden sm:inline-block">Logout</span>
                        </button>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
