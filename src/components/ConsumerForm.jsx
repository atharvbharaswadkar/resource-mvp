import React, { useState } from 'react';
import { ArrowLeft, MapPin, Smartphone, Laptop, AlertCircle } from 'lucide-react';
import { findMatchingShops } from '../utils/matchingParams';

const ConsumerForm = ({ onBack }) => {
    const [formData, setFormData] = useState({
        deviceType: 'Phone',
        issue: '',
        location: ''
    });
    const [matches, setMatches] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.issue || !formData.location) return;

        // Simulate finding matches
        const results = findMatchingShops(formData.issue);
        setMatches(results);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-600 mb-6 hover:text-resource-green"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </button>

                <div className="bg-white rounded-2xl shadow-sm p-8">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">Describe Your Issue</h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Device Type</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, deviceType: 'Phone' })}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition ${formData.deviceType === 'Phone'
                                            ? 'border-resource-green bg-resource-light text-resource-green'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <Smartphone className="w-8 h-8" />
                                    <span className="font-medium">Phone</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, deviceType: 'Laptop' })}
                                    className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition ${formData.deviceType === 'Laptop'
                                            ? 'border-resource-green bg-resource-light text-resource-green'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <Laptop className="w-8 h-8" />
                                    <span className="font-medium">Laptop</span>
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Specific Issue</label>
                            <select
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-resource-green focus:border-transparent outline-none"
                                value={formData.issue}
                                onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                                required
                            >
                                <option value="">Select an issue...</option>
                                <option value="iPhone Screen">iPhone Screen Damage</option>
                                <option value="iPhone Battery">iPhone Battery Issue</option>
                                <option value="Android Screen">Android Screen Damage</option>
                                <option value="Laptop Screen">Laptop Screen Damage</option>
                                <option value="Laptop Keyboard">Laptop Keyboard Issue</option>
                                <option value="General Diagnosis">Not Sure / General Diagnosis</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Location / Area</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="e.g. Indiranagar, Koramangala"
                                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-resource-green focus:border-transparent outline-none"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-resource-green text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
                        >
                            Find Repair Shops
                        </button>
                    </form>

                    {/* Results Area */}
                    {matches && (
                        <div className="mt-8 border-t pt-8">
                            <h3 className="text-xl font-bold mb-4">Recommended Shops</h3>
                            {matches.length === 0 ? (
                                <div className="p-4 bg-yellow-50 text-yellow-800 rounded-lg flex items-center gap-3">
                                    <AlertCircle className="w-5 h-5" />
                                    No direct matches found for this specific issue. Try 'General Diagnosis'.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {matches.map(shop => (
                                        <div key={shop.id} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="font-bold text-lg">{shop.name}</h4>
                                                    <p className="text-gray-600 flex items-center gap-1">
                                                        <MapPin className="w-4 h-4" /> {shop.location}
                                                    </p>
                                                </div>
                                                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                                    {shop.rating} ★
                                                </span>
                                            </div>
                                            <div className="mt-3 flex gap-2 flex-wrap">
                                                {shop.skills.map(skill => (
                                                    <span key={skill} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                            <button className="w-full mt-4 border border-resource-green text-resource-green py-2 rounded-lg font-medium hover:bg-green-50 transition">
                                                Request Service
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ConsumerForm;
