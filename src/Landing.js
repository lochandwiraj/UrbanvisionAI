import React from 'react';

function Landing({ onEnter }) {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      position: 'relative',
      background: '#000',
      overflow: 'hidden'
    }}>
      {/* Background Image */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
        opacity: 0.8
      }} />

      {/* Dark Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))',
      }} />

      {/* Content */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textAlign: 'center',
        padding: '20px',
        zIndex: 10
      }}>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          marginBottom: '30px',
          textShadow: '3px 3px 15px rgba(0,0,0,0.9)',
          animation: 'fadeIn 1.5s ease-in',
          fontWeight: 'bold',
          lineHeight: '1.2'
        }}>
          Bengaluru is Losing<br/>Its Green Lungs
        </h1>

        <div style={{
          background: 'rgba(255,0,0,0.2)',
          border: '2px solid #ff0000',
          padding: '30px 50px',
          borderRadius: '15px',
          marginBottom: '40px',
          animation: 'fadeIn 2s ease-in',
          backdropFilter: 'blur(10px)'
        }}>
          <p style={{
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            marginBottom: '10px',
            color: '#ff6666',
            fontWeight: 'bold'
          }}>
            📉 2 Lakes Disappear Every Year
          </p>

          <p style={{
            fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
            color: '#ff9999',
            fontWeight: '500'
          }}>
            🚨 15 Lost in the Last Decade
          </p>
        </div>

        <div style={{
          marginBottom: '50px',
          animation: 'fadeIn 2.5s ease-in'
        }}>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.4rem)',
            color: '#aaa',
            marginBottom: '10px'
          }}>
            ₹500 Crore wasted yearly on poor planning
          </p>
          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.4rem)',
            color: '#aaa'
          }}>
            2.1 Million people without adequate infrastructure
          </p>
        </div>

        <button 
          onClick={onEnter} 
          style={{
            padding: '20px 60px',
            fontSize: 'clamp(1rem, 2vw, 1.5rem)',
            background: 'linear-gradient(90deg, #00ff00, #00aa00)',
            color: '#000',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 8px 30px rgba(0,255,0,0.5)',
            transition: 'all 0.3s ease',
            animation: 'pulse 2s infinite'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.1)';
            e.target.style.boxShadow = '0 12px 40px rgba(0,255,0,0.7)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 8px 30px rgba(0,255,0,0.5)';
          }}
        >
          See the Solution →
        </button>

        <p style={{
          marginTop: '30px',
          fontSize: '0.9rem',
          color: '#666',
          animation: 'fadeIn 3s ease-in'
        }}>
          Built with real government data • ISRO Bhuvan • OpenStreetMap
        </p>
      </div>
    </div>
  );
}

export default Landing;