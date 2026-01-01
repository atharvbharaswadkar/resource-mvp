import React, { useState } from 'react';
import { repairShops } from '../data/shops';

const RepairRequest = ({ goBack }) => {
    const [step, setStep] = useState(1); // 1: Form, 2: List, 3: Success
    const [formData, setFormData] = useState({
        device: 'iPhone', // Default
        issue: '',
        location: ''
    });
    const [selectedShop, setSelectedShop] = useState(null);

    // Initial Form Submit -> Show Listings
    const handleFormSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    // Select Shop -> Show Success AND Add Request
    const handleShopSelect = (shop) => {
        setSelectedShop(shop);

        setStep(3);
    };

    // --- STEP 1: INTAKE FORM ---
    if (step === 1) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full animate-fade-in">
                    <button onClick={goBack} className="text-gray-400 hover:text-gray-600 mb-4">← Back</button>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Describe your issue</h2>

                    <form onSubmit={handleFormSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Device Type</label>
                            <select
                                required
                                value={formData.device}
                                onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white"
                            >
                                <option value="iPhone">iPhone</option>
                                <option value="Android Phone">Android Phone</option>
                                <option value="MacBook">MacBook</option>
                                <option value="Windows Laptop">Windows Laptop</option>
                                <option value="Tablet">Tablet</option>
                                <option value="Other">Other Electronics</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">What's wrong?</label>
                            <textarea
                                placeholder="e.g. Screen cracked, Battery draining fast"
                                required
                                rows="3"
                                value={formData.issue}
                                onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location / Zip Code</label>
                            <input
                                type="text"
                                placeholder="e.g. Indiranagar, 560038"
                                required
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            />
                        </div>

                        <button type="submit" className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition transform hover:scale-[1.02]">
                            Find Repair Shops
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    // --- STEP 2: SHOP LISTINGS ---
    if (step === 2) {
        // Simple filter based on text, could be improved with real geolocation later
        const filteredShops = repairShops.filter(shop =>
            // Show all shops for demo, or filter if location text matches area
            // For MVP/Demo: Just showing them all is usually better unless exact match
            true
        );

        return (
            <div className="min-h-screen bg-gray-50 p-6 font-sans flex flex-col items-center">
                <div className="w-full max-w-2xl">
                    <div className="flex items-center mb-6 justify-between">
                        <button onClick={() => setStep(1)} className="text-gray-500 hover:text-green-700 transition flex items-center gap-2">
                            <span>←</span> Edit Request
                        </button>
                        <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                            Showing results for "{formData.device}" near {formData.location}
                        </span>
                    </div>

                    <div className="space-y-4">
                        {filteredShops.map((shop) => (
                            <div key={shop.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                            {shop.name}
                                            {shop.verified && (
                                                <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wide font-bold">
                                                    Partner
                                                </span>
                                            )}
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-1">{shop.address}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="bg-green-50 text-green-700 px-2 py-1 rounded-md text-sm font-bold inline-block mb-1">
                                            {shop.rating} ★
                                        </div>
                                        <p className="text-xs text-gray-400">{shop.reviews} reviews</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {shop.specialties.map((tag, idx) => (
                                        <span key={idx} className="bg-gray-50 text-gray-600 text-xs px-3 py-1 rounded-full border border-gray-100">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <button
                                    onClick={() => handleShopSelect(shop)}
                                    className="w-full bg-green-700 text-white font-medium py-2 rounded-lg hover:bg-green-800 transition shadow-sm"
                                >
                                    Request Repair Quote
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // --- STEP 3: SUCCESS ---
    return (
        <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center animate-bounce-in">
                <div className="bg-green-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">🎉</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Request Sent!</h2>
                <p className="text-gray-600 mb-6">
                    <span className="font-semibold text-gray-900">{selectedShop?.name}</span> has received your request for: <br />
                    <em className="text-gray-500">"{formData.issue}"</em>
                </p>
                <div className="bg-gray-50 p-4 rounded-lg mb-6 text-sm text-left border border-gray-100">
                    <p><strong>Next Steps:</strong></p>
                    <ul className="list-disc pl-5 text-gray-600 mt-1">
                        <li>The shop will review your issue.</li>
                        <li>You'll receive a quote estimate shortly.</li>
                        <li>You can chat with them to schedule a drop-off.</li>
                    </ul>
                </div>
                <button onClick={goBack} className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800">
                    Return to Home
                </button>
            </div>
        </div>
    );
};

export default RepairRequest;