import React from 'react';

const PrincipalDashboard = () => {
    const kpis = [
        { title: 'Total Students', value: '1,245', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', color: 'indigo' },
        { title: 'Total Teachers', value: '48', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', color: 'blue' },
        { title: 'Revenue (MTD)', value: '$45,200', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'green' },
        { title: 'Overall Attendance', value: '94.2%', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: 'purple' },
    ];

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="stats-grid">
                {kpis.map((kpi, idx) => (
                    <div key={idx} className="stat-box flex-row items-center border-l-4" style={{ borderColor: `var(--${kpi.color}, #1A73E8)` }}>
                        <div className={`p-3 rounded-full bg-${kpi.color}-100 text-${kpi.color}-600 mr-4`}>
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={kpi.icon} />
                            </svg>
                        </div>
                        <div>
                            <p className="stat-title">{kpi.title}</p>
                            <p className="stat-value text-2xl mt-0">{kpi.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Teacher Leave Approvals */}
            <div className="card">
                <h3 className="text-lg font-bold text-textMain mb-6 border-b border-gray-100 pb-2">Teacher Leave Approvals (Pending)</h3>

                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Teacher</th>
                                <th>Dates</th>
                                <th>Reason</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Mock Data */}
                            <tr>
                                <td>
                                    <div className="text-sm font-medium text-textMain">Sarah Jenkins</div>
                                    <div className="text-sm text-textMuted">Physics Department</div>
                                </td>
                                <td>
                                    Oct 12 - Oct 14
                                </td>
                                <td>
                                    Attending Educational Seminar
                                </td>
                                <td className="text-center space-x-2">
                                    <button className="text-green-600 font-medium hover:text-green-900">Approve</button>
                                    <span className="text-gray-300">|</span>
                                    <button className="text-red-600 font-medium hover:text-red-900">Reject</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PrincipalDashboard;
