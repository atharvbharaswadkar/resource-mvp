import React from 'react';

const ShopDashboard = ({ goBack }) => {
    // Mock incoming requests
    // Using hardcoded mock state for demo purposes as unconnected component
    const displayRequests = [
        {
            id: 101,
            customer: "Amit Sharma",
            device: "iPhone 13",
            issue: "Screen Cracked",
            location: "Koramangala 4th Block",
            status: "rejected",
            time: "10 mins ago"
        },
        {
            id: 102,
            customer: "Priya V",
            device: "MacBook Air M1",
            issue: "Battery draining fast",
            location: "Indiranagar",
            status: "pending",
            time: "45 mins ago"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-6 font-sans">

            {/* HEADER SECTION */}
            <div className="flex justify-between items-center mb-8">
                {/* The Back Button */}
                <button
                    onClick={goBack}
                    className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <span className="mr-2 text-xl">←</span>
                    <span className="font-medium">Back to Home</span>
                </button>

                {/* Shop Status */}
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="font-medium text-sm text-gray-700">TechFix Dashboard</span>
                </div>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-6">Incoming Requests</h1>

            {/* REQUESTS LIST */}
            <div className="space-y-4 max-w-4xl mx-auto">
                {displayRequests.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No requests yet. Go to the Consumer App and send one!
                    </div>
                ) : (
                    displayRequests.map(req => (
                        <div key={req.id} className={`bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start hover:shadow-md transition-shadow ${req.status === 'pending' ? 'border-l-4 border-l-green-500' : ''}`}>
                            <div>
                                <div className="flex justify-between w-full mb-1">
                                    <h3 className="font-bold text-lg text-gray-900">{req.device}</h3>
                                </div>
                                <p className="text-gray-600 mb-4">{req.issue}</p>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                        {req.customer}
                                    </span>
                                    <span className="text-gray-300">•</span>
                                    <span>{req.location}</span>
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0 text-right w-full md:w-auto">
                                <span className="text-xs text-gray-400 block mb-4">{req.time}</span>

                                {req.status === 'pending' ? (
                                    <div className="flex gap-3 w-full md:w-auto">
                                        <button
                                            className="flex-1 md:flex-none px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 text-sm font-medium transition"
                                        >
                                            Reject
                                        </button>
                                        <button
                                            className="flex-1 md:flex-none px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 text-sm font-medium transition shadow-sm"
                                        >
                                            Accept
                                        </button>
                                    </div>
                                ) : (
                                    <span className={`font-medium flex items-center justify-end gap-1 px-3 py-1 rounded-full text-sm inline-block ${req.status === 'accepted' ? 'text-green-600 bg-green-50' : 'text-red-500 bg-red-50'
                                        }`}>
                                        {req.status === 'accepted' ? (
                                            <>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                Accepted
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                                Rejected
                                            </>
                                        )}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ShopDashboard;