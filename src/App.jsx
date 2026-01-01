import React, { useState } from 'react';
import ShopDashboard from './components/ShopDashboard';
import RepairRequest from './components/RepairRequest';

function App() {
    const [view, setView] = useState('consumer');

    return (
        <div className="min-h-screen font-sans text-gray-800 bg-white">

            {/* --- MAIN APP VIEWS --- */}

            {view === 'consumer' && (
                <div className="flex flex-col min-h-screen">

                    {/* 1. HEADER */}
                    <header className="flex justify-between items-center px-8 py-6 bg-white sticky top-0 z-10 shadow-sm">
                        <div className="flex items-center gap-2">
                            {/* LOGO: Leaf Icon */}
                            <div className="bg-green-100 p-2 rounded-lg">
                                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10-10 10Z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                                </svg>
                            </div>
                            <span className="text-xl font-bold text-gray-900 tracking-tight">ReSource</span>
                        </div>

                        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
                            {/* "For Shops" LINK - Switches to Dashboard */}
                            <button
                                onClick={() => setView('shop')}
                                className="hover:text-green-700 transition-colors"
                            >
                                For Shops
                            </button>

                            <button className="bg-green-700 text-white px-5 py-2 rounded-full hover:bg-green-800 transition shadow-sm">
                                Get Started
                            </button>
                        </div>
                    </header>

                    {/* 2. HERO SECTION */}
                    <main className="flex-grow flex flex-col items-center justify-center text-center px-4 mt-10 mb-20">
                        {/* TAGLINE */}
                        <h1 className="text-6xl font-bold text-gray-900 mb-6 tracking-tight">
                            A new way of <span className="text-green-700">life</span>
                        </h1>
                        <p className="text-gray-500 text-lg max-w-2xl mb-10 leading-relaxed">
                            Don't let your electronics become waste. Connect with trusted local repair shops in Bangalore or recycle responsibly.
                        </p>

                        {/* BUTTONS: Repair & Recycle */}
                        <div className="flex gap-4">
                            <button
                                onClick={() => setView('request')}
                                className="bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-800 transition shadow-md flex items-center gap-2"
                            >
                                Start Repairing <span>→</span>
                            </button>

                            <button
                                onClick={() => setView('request')}
                                className="bg-white border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-green-600 hover:text-green-600 transition shadow-sm"
                            >
                                Recycle E-Waste ♻
                            </button>
                        </div>
                    </main>

                    {/* 3. FEATURES SECTION */}
                    <div className="px-8 pb-20 max-w-6xl mx-auto w-full">
                        <div className="grid md:grid-cols-3 gap-6">

                            {/* Feature 1 */}
                            <div className="bg-green-50 p-8 rounded-2xl border border-green-100">
                                <div className="w-12 h-12 mb-4 bg-white rounded-xl flex items-center justify-center text-green-700 shadow-sm">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-gray-900">Expert Repair</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">Connect with rated and verified repair specialists in your neighborhood.</p>
                            </div>

                            {/* Feature 2 */}
                            <div className="bg-green-50 p-8 rounded-2xl border border-green-100">
                                <div className="w-12 h-12 mb-4 bg-white rounded-xl flex items-center justify-center text-green-700 shadow-sm">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-gray-900">Circular Economy</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">Extend the life of your devices and reduce e-waste footprint.</p>
                            </div>

                            {/* Feature 3 */}
                            <div className="bg-green-50 p-8 rounded-2xl border border-green-100">
                                <div className="w-12 h-12 mb-4 bg-white rounded-xl flex items-center justify-center text-green-700 shadow-sm">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-gray-900">Eco Friendly</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">Promoting a sustainable future through responsible consumption.</p>
                            </div>

                        </div>
                    </div>

                    {/* 4. FOOTER */}
                    <footer className="py-8 text-center text-gray-400 text-xs border-t border-gray-100">
                        © 2025 ReSource. All rights reserved.
                    </footer>

                </div>
            )}

            {/* --- OTHER VIEWS (Request Form & Dashboard) --- */}
            {view === 'request' && <RepairRequest goBack={() => setView('consumer')} />}
            {view === 'shop' && <ShopDashboard goBack={() => setView('consumer')} />}
        </div>
    );
}

export default App;