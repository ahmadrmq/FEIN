import React from 'react';

const DashboardHeader = ({ onToggleFreeze }) => {
    return (
        <header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 20px',
            borderBottom: '1px solid var(--border-color)',
            background: 'var(--panel-bg)',
            height: '60px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    fontWeight: 'bold',
                    color: 'var(--primary)',
                    letterSpacing: '2px',
                    textShadow: '0 0 10px var(--primary)'
                }}>
                    FEIN
                </div>
                <div style={{
                    borderLeft: '2px solid var(--text-secondary)',
                    height: '20px',
                    paddingLeft: '15px',
                    color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem'
                }}>
                    Financial Entity Intelligence Network
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                {/* Treasury Freeze Widget */}
                <div
                    className="sidebar-group"
                    onClick={onToggleFreeze} // interactive
                    style={{
                        display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px',
                        backgroundColor: 'rgba(255, 0, 85, 0.05)',
                        border: '1px solid rgba(255, 0, 85, 0.3)',
                        borderRadius: '99px',
                        cursor: 'pointer',
                        transition: 'background 0.3s'
                    }}
                    title="Toggle Freeze (Simulation)"
                >
                    <div style={{
                        width: '8px', height: '8px', borderRadius: '50%',
                        backgroundColor: 'var(--accent)',
                        animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite'
                    }} />
                    <span style={{
                        fontSize: '11px', fontWeight: '900', textTransform: 'uppercase',
                        color: 'var(--accent)', fontStyle: 'italic', letterSpacing: '1px'
                    }}>Treasury Freeze Status: ARMED</span>
                    <style>{`@keyframes ping { 75%, 100% { transform: scale(2); opacity: 0; } }`}</style>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%', boxShadow: '0 0 5px var(--success)' }}></span>
                    SYSTEM ONLINE
                </div>
                <div style={{ color: 'var(--secondary)' }}>
                    v2.5.0-ALPHA
                </div>
            </div>
        </header>
    );
};

export default DashboardHeader;
