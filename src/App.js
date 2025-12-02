import React, { useState, useEffect } from 'react';
import './App.css';
import Landing from './Landing';
import Map from './Map';
import LoadingScreen from './LoadingScreen';

function App() {
  const [currentView, setCurrentView] = useState('loading');

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setCurrentView('landing');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleEnterDemo = () => {
    setCurrentView('map');
  };

  return (
    <div className="App">
      {currentView === 'loading' && <LoadingScreen />}
      {currentView === 'landing' && <Landing onEnter={handleEnterDemo} />}
      {currentView === 'map' && <Map />}
    </div>
  );
}

export default App;