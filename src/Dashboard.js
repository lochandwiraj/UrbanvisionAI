import React from 'react';

function Dashboard() {
  const stats = [
    {
      icon: '💰',
      title: 'Potential Savings',
      value: '₹250 Crore',
      subtitle: 'Annually with optimal planning',
      color: '#00ff00'
    },
    {
      icon: '👥',
      title: 'People Impacted',
      value: '2.1 Million',
      subtitle: 'Citizens in underserved areas',
      color: '#ff6600'
    },
    {
      icon: '🏥',
      title: 'Hospitals Needed',
      value: '12 New',
      subtitle: 'In identified gap zones',
      color: '#ff0000'
    },
    {
      icon: '🌊',
      title: 'Lakes at Risk',
      value: '23 Active',
      subtitle: 'Requiring immediate protection',
      color: '#00ffff'
    },
    {
      icon: '🌳',
      title: 'Green Cover Lost',
      value: '34%',
      subtitle: 'Since 2010 (142 km²)',
      color: '#ffaa00'
    },
    {
      icon: '⏱️',
      title: 'Emergency Response',
      value: '18 Minutes',
      subtitle: 'Average ambulance delay in gaps',
      color: '#ff3366'
    }
  ];

  return (
    <div style={{
      position: 'absolute',
      top: 20,
      left: 20,
      background: 'rgba(0,0,0,0.9)',
      padding: '25px',
      borderRadius: '20px',
      maxWidth: '380px',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(0,255,0,0.3)',
      boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
      zIndex: 1000
    }}>
      <h2 style={{
        color: '#00ff00',
        marginTop: 0,
        marginBottom: '25px',
        fontSize: '1.8rem',
        textAlign: 'center',
        textShadow: '0 0 10px rgba(0,255,0,0.5)'
      }}>
        📊 Impact Analysis
      </h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '15px',
        marginBottom: '20px'
      }}>
        {stats.map((stat, index) => (
          <div 
            key={index} 
            style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '18px',
              borderRadius: '12px',
              border: `1px solid ${stat.color}33`,
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.background = `${stat.color}15`;
              e.currentTarget.style.borderColor = stat.color;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              e.currentTarget.style.borderColor = `${stat.color}33`;
            }}
          >
            <div style={{
              fontSize: '2.5rem',
              marginBottom: '8px',
              textAlign: 'center'
            }}>
              {stat.icon}
            </div>
            <div style={{
              fontSize: '0.7rem',
              color: '#999',
              marginBottom: '5px',
              textAlign: 'center',
              fontWeight: '500'
            }}>
              {stat.title}
            </div>
            <div style={{
              fontSize: '1.4rem',
              color: stat.color,
              fontWeight: 'bold',
              marginBottom: '5px',
              textAlign: 'center',
              textShadow: `0 0 5px ${stat.color}66`
            }}>
              {stat.value}
            </div>
            <div style={{
              fontSize: '0.65rem',
              color: '#666',
              textAlign: 'center',
              lineHeight: '1.3'
            }}>
              {stat.subtitle}
            </div>
          </div>
        ))}
      </div>
      
      {/* Progress Bar */}
      <div style={{
        padding: '20px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '12px',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          <span style={{ 
            color: 'white', 
            fontSize: '0.95rem',
            fontWeight: 'bold'
          }}>
            Infrastructure Coverage
          </span>
          <span style={{ 
            color: '#ff6600', 
            fontSize: '0.95rem', 
            fontWeight: 'bold',
            textShadow: '0 0 5px rgba(255,102,0,0.5)'
          }}>
            62%
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '24px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)'
        }}>
          <div style={{
            width: '62%',
            height: '100%',
            background: 'linear-gradient(90deg, #ff0000, #ff6600, #ffaa00, #00ff00)',
            animation: 'slideIn 2s ease-out',
            boxShadow: '0 0 10px rgba(0,255,0,0.5)',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              animation: 'shimmer 2s infinite'
            }} />
          </div>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '10px'
        }}>
          <p style={{
            color: '#ff6666',
            fontSize: '0.75rem',
            margin: 0,
            fontWeight: 'bold'
          }}>
            ⚠️ 38% Underserved
          </p>
          <p style={{
            color: '#888',
            fontSize: '0.75rem',
            margin: 0
          }}>
            ~800K people
          </p>
        </div>
      </div>

      {/* Quick Stats Summary */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        background: 'linear-gradient(135deg, rgba(0,255,0,0.1), rgba(0,255,255,0.1))',
        borderRadius: '12px',
        border: '1px solid rgba(0,255,0,0.3)'
      }}>
        <p style={{
          color: '#00ff00',
          fontSize: '0.85rem',
          margin: '0 0 8px 0',
          fontWeight: 'bold'
        }}>
          💡 If Our Recommendations Implemented:
        </p>
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          color: '#aaa',
          fontSize: '0.75rem',
          lineHeight: '1.8'
        }}>
          <li>✓ 450K+ additional people served</li>
          <li>✓ ₹120 Cr investment → ₹500 Cr saved</li>
          <li>✓ Emergency response time ↓ 60%</li>
          <li>✓ 5 lakes protected from encroachment</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;