import React from 'react';
import { motion } from 'framer-motion';

const SecurityAlert = ({ data, onClose }) => {
    if (!data) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(20, 0, 0, 0.8)', backdropFilter: 'blur(5px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999
        }} onClick={onClose}>

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={e => e.stopPropagation()}
                style={{
                    position: 'relative',
                    width: '600px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '40px',
                    background: '#050000',
                    border: '2px solid var(--accent)',
                    boxShadow: '0 0 80px rgba(255, 0, 85, 0.3)',
                    clipPath: 'polygon(10% 0, 90% 0, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0 90%, 0 10%)'
                }}
            >
                {/* Header Line */}
                <div style={{
                    position: 'absolute', top: '20px', left: 0, right: 0, height: '2px',
                    background: 'linear-gradient(90deg, transparent, var(--accent), transparent)'
                }}></div>

                {/* Blinking Alert Text */}
                <h1 className="glitch-text" style={{
                    color: 'var(--accent)',
                    textTransform: 'uppercase',
                    fontSize: '2rem',
                    letterSpacing: '4px',
                    textShadow: '0 0 20px var(--accent)',
                    margin: '0 0 30px 0',
                    textAlign: 'center'
                }}>
                    Compliance Alert
                </h1>

                {/* Big X Icon (SVG) */}
                <div style={{ marginBottom: '30px' }}>
                    <svg width="150" height="150" viewBox="0 0 100 100">
                        {/* Octagon Shape */}
                        <polygon points="30,0 70,0 100,30 100,70 70,100 30,100 0,70 0,30"
                            fill="rgba(255,0,85,0.1)" stroke="#ff0055" strokeWidth="2"
                            style={{ filter: 'drop-shadow(0 0 15px #ff0055)' }}
                        />
                        {/* X Cross */}
                        <line x1="35" y1="35" x2="65" y2="65" stroke="#ff0055" strokeWidth="6" strokeLinecap="square" />
                        <line x1="65" y1="35" x2="35" y2="65" stroke="#ff0055" strokeWidth="6" strokeLinecap="square" />
                    </svg>
                </div>

                <h2 style={{ color: '#fff', textAlign: 'center', textTransform: 'uppercase', fontSize: '1.5rem', margin: '0 0 10px 0', fontFamily: 'var(--font-display)', letterSpacing: '2px' }}>
                    Transaction Blocked
                </h2>

                <p style={{
                    color: 'var(--text-secondary)', textAlign: 'center', fontFamily: 'var(--font-mono)',
                    marginBottom: '30px', fontSize: '1rem', borderTop: '1px solid var(--accent)', paddingTop: '10px',
                    width: '100%'
                }}>
                    {data.reason || "Sanctioned Address Detected."}
                </p>

                <button
                    onClick={onClose}
                    style={{
                        background: 'var(--accent)', color: '#fff',
                        border: 'none', padding: '12px 30px',
                        fontFamily: 'var(--font-mono)', fontSize: '1rem',
                        fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px',
                        cursor: 'pointer', boxShadow: '0 0 30px rgba(255, 0, 85, 0.5)',
                        clipPath: 'polygon(10% 0, 100% 0, 100% 80%, 90% 100%, 0 100%, 0 20%)',
                        transition: 'transform 0.2s',
                        animation: 'pulse-btn 2s infinite'
                    }}
                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    ACKNOWLEDGE ⚠
                    <style>{`
                        @keyframes pulse-btn {
                            0% { box-shadow: 0 0 20px rgba(255, 0, 85, 0.4); }
                            50% { box-shadow: 0 0 40px rgba(255, 0, 85, 0.8); }
                            100% { box-shadow: 0 0 20px rgba(255, 0, 85, 0.4); }
                        }
                    `}</style>
                </button>

            </motion.div>
        </div>
    );
};

export default SecurityAlert;
