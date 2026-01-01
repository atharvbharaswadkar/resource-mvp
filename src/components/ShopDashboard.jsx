import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, User } from 'lucide-react';

const ShopDashboard = ({ onBack }) => {
    // Mock incoming requests
    const [requests, setRequests] = useState([
        {
            id: 101,
            customer: "Amit Sharma",
            device: "iPhone 13",
            issue: "Screen Cracked",
            location: "Koramangala 4th Block",
            status: "pending",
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
    ]);

    const handleAction = (id, action) => {
        setRequests(requests.map(req =>
            req.id === id ? { ...req, status: action } : req
        ));
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-gray-600 hover:text-resource-green"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </button>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="font-medium text-sm">TechFix Bangalore (Online)</span>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-6 text-gray-900">Incoming Requests</h2>

                <div className="grid gap-4">
                    {requests.map(req => (
                        <div key={req.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex flex-col md:flex-row justify-between gap-4">
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-lg">{req.device}</h3>
                                        <span className="text-sm text-gray-400">{req.time}</span>
                                    </div>
                                    <p className="text-gray-600 mt-1">{req.issue}</p>

                                    <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <User className="w-4 h-4" /> {req.customer}
                                        </span>
                                        <span>•</span>
                                        <span>{req.location}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-6 min-w-[200px] justify-end">
                                    {req.status === 'pending' ? (
                                        <>
                                            <button
                                                onClick={() => handleAction(req.id, 'rejected')}
                                                className="flex-1 md:flex-none px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 font-medium transition"
                                            >
                                                Reject
                                            </button>
                                            <button
                                                onClick={() => handleAction(req.id, 'accepted')}
                                                className="flex-1 md:flex-none px-6 py-2 bg-resource-green text-white rounded-lg hover:bg-green-700 font-medium transition shadow-sm"
                                            >
                                                Accept
                                            </button>
                                        </>
                                    ) : (
                                        <div className={`flex items-center gap-2 font-medium ${req.status === 'accepted' ? 'text-green-600' : 'text-red-500'}`}>
                                            {req.status === 'accepted' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                                            <span className="capitalize">{req.status}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {requests.length === 0 && (
                        <div className="text-center py-12 text-gray-500">
                            No active requests at the moment.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ShopDashboard;
