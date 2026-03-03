import React from 'react';

const TeacherDashboard = () => {
    const actions = [
        { title: 'Mark Student Attendance', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
        { title: 'Upload Exam Marks', icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12' },
        { title: 'Apply for Leave', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {actions.map((action, idx) => (
                    <div key={idx} className="card cursor-pointer hover:-translate-y-1 flex items-center space-x-4">
                        <div className="p-3 bg-primary/10 text-primary rounded-sms">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={action.icon} />
                            </svg>
                        </div>
                        <h3 className="text-md font-semibold text-textMain">{action.title}</h3>
                    </div>
                ))}
            </div>

            <div className="card">
                <h3 className="text-lg font-bold text-textMain mb-6 border-b border-gray-100 pb-2">Recent Classes</h3>
                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Class</th>
                                <th>Subject</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="font-medium">10th A</td>
                                <td>Mathematics</td>
                                <td><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-accent/10 text-accent">Done</span></td>
                            </tr>
                            <tr>
                                <td className="font-medium">9th B</td>
                                <td>Physics</td>
                                <td><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Pending</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
