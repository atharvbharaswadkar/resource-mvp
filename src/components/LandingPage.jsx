import React from 'react';
import { ArrowRight, Leaf, Wrench, RefreshCw } from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Navigation */}
            <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
                <div className="text-2xl font-bold text-resource-green flex items-center gap-2">
                    <Leaf className="w-8 h-8" />
                    ReSource
                </div>
                <div className="space-x-4">
                    <button
                        onClick={() => onGetStarted('shop')}
                        className="text-gray-600 hover:text-resource-green font-medium"
                    >
                        For Shops
                    </button>
                    <button
                        onClick={() => onGetStarted('consumer')}
                        className="bg-resource-green text-white px-6 py-2 rounded-full hover:bg-green-700 transition"
                    >
                        Get Started
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-grow flex items-center justify-center p-6">
                <div className="max-w-4xl w-full text-center space-y-8">
                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight">
                        A new way of <span className="text-resource-green">life</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Don't let your electronics became waste. Connect with trusted local repair shops in Bangalore or recycle responsibly.
                    </p>

                    <div className="flex justify-center gap-4 pt-4">
                        <button
                            onClick={() => onGetStarted('consumer')}
                            className="group flex items-center gap-2 bg-resource-green text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition"
                        >
                            Start Repairing
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
                        <div className="p-6 bg-resource-light rounded-2xl">
                            <Wrench className="w-10 h-10 text-resource-green mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Expert Repair</h3>
                            <p className="text-gray-600">Connect with rated and verified repair specialists in your neighborhood.</p>
                        </div>
                        <div className="p-6 bg-resource-light rounded-2xl">
                            <RefreshCw className="w-10 h-10 text-resource-green mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Circular Economy</h3>
                            <p className="text-gray-600">Extend the life of your devices and reduce e-waste footprint.</p>
                        </div>
                        <div className="p-6 bg-resource-light rounded-2xl">
                            <Leaf className="w-10 h-10 text-resource-green mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Eco Friendly</h3>
                            <p className="text-gray-600">Promoting a sustainable future through responsible consumption.</p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="p-6 text-center text-gray-500 text-sm">
                © 2025 ReSource. All rights reserved.
            </footer>
        </div>
    );
};

export default LandingPage;
