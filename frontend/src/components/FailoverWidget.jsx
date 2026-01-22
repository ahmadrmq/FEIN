import React, { useState, useEffect } from 'react';

const FailoverWidget = () => {
    // Mocking the real-time latency updates
    const [latency, setLatency] = useState(234);

    useEffect(() => {
        const interval = setInterval(() => {
            setLatency(Math.floor(Math.random() * (240 - 210 + 1)) + 210);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: '24px',
            right: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'flex-end',
            zIndex: 100
        }}>
            <div style={{
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                padding: '12px',
                borderRadius: '8px',
                textAlign: 'right'
            }}>
                <p style={{
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.1em',
                    margin: 0
                }}>Processing Speed</p>
                <p style={{
                    fontSize: '1.25rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--primary)',
                    fontWeight: 'bold',
                    margin: 0,
                    textShadow: '0 0 10px rgba(0, 240, 255, 0.5)'
                }}>{latency}ms</p>
            </div>

            <div style={{
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(0, 255, 159, 0.3)',
                padding: '8px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}>
                <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--success)',
                    boxShadow: '0 0 8px var(--success)',
                    animation: 'pulse 1.5s infinite'
                }}></div>
                <p style={{
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    color: 'var(--success)',
                    fontWeight: 'bold',
                    margin: 0
                }}>Primary Rail: Circle Active</p>
            </div>
        </div>
    );
};

export default FailoverWidget;
