import React from 'react';

const StudentDashboard = () => {
    const cards = [
        { title: 'View Attendance', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', bg: 'bg-blue-50', text: 'text-blue-600', val: '92%' },
        { title: 'View Exam Results', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', bg: 'bg-green-50', text: 'text-green-600', val: 'New' },
        { title: 'View Fees Status', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', bg: 'bg-purple-50', text: 'text-purple-600', val: 'Paid' },
        { title: 'View Notices', icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', bg: 'bg-orange-50', text: 'text-orange-600', val: '3' },
    ];

    return (
        <div className="space-y-6">
            <div className="stats-grid">
                {cards.map((card, idx) => (
                    <div key={idx} className="stat-box flex flex-col items-center text-center cursor-pointer">
                        <div className={`p-4 rounded-full ${card.bg} ${card.text} mb-4`}>
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={card.icon} />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-textMain">{card.title}</h3>
                        <span className={`mt-2 text-sm font-medium px-2.5 py-0.5 rounded-full ${card.bg} ${card.text}`}>{card.val}</span>
                    </div>
                ))}
            </div>

            <div className="card">
                <h3 className="text-lg font-bold text-textMain mb-4">Upcoming Schedule</h3>
                <p className="text-textMuted text-sm">Dashboard metrics and charts placeholder. The UI structure is prepared.</p>
            </div>
        </div>
    );
};

export default StudentDashboard;
