import React from 'react';

function LoadingScreen() {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white'
    }}>
      <div style={{
        fontSize: '5rem',
        marginBottom: '30px',
        animation: 'pulse 1.5s infinite'
      }}>
        🗺️
      </div>
      
      <h2 style={{ 
        fontSize: '2.5rem', 
        marginBottom: '15px',
        background: 'linear-gradient(90deg, #00ff00, #00ffff)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: 'bold'
      }}>
        Urban Intelligence Platform
      </h2>
      
      <p style={{ 
        color: '#888', 
        fontSize: '1.2rem',
        marginBottom: '40px'
      }}>
        Analyzing 2.1 million data points...
      </p>
      
      {/* Fake progress bar */}
      <div style={{
        width: '400px',
        height: '6px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '3px',
        overflow: 'hidden',
        boxShadow: '0 0 10px rgba(0,255,0,0.3)'
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, #00ff00, #00ffff)',
          animation: 'slideProgress 2s ease-in-out'
        }} />
      </div>

      <p style={{
        marginTop: '20px',
        color: '#666',
        fontSize: '0.9rem',
        fontStyle: 'italic'
      }}>
        Powered by ISRO Bhuvan & OpenStreetMap
      </p>
    </div>
  );
}

export default LoadingScreen;