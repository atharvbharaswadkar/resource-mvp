import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ConsumerForm from './components/ConsumerForm';
import ShopDashboard from './components/ShopDashboard';

function App() {
    const [view, setView] = useState('home'); // home, consumer, shop

    const renderView = () => {
        switch (view) {
            case 'consumer':
                return <ConsumerForm onBack={() => setView('home')} />;
            case 'shop':
                return <ShopDashboard onBack={() => setView('home')} />;
            case 'home':
            default:
                return <LandingPage onGetStarted={(type) => setView(type)} />;
        }
    };

    return (
        <>
            {renderView()}
        </>
    );
}

export default App;
