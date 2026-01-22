import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

const ConfirmationModal = ({ data, onConfirm, onCancel }) => {
    if (!data) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(15px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000
        }}>
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                    width: '450px',
                    background: '#050510',
                    border: '1px solid var(--secondary)',
                    boxShadow: '0 0 50px rgba(0, 112, 255, 0.2)',
                    position: 'relative'
                }}
            >
                {/* Decorative header line */}
                <div style={{ height: '2px', background: 'var(--secondary)', width: '100%', boxShadow: '0 0 10px var(--secondary)' }} />

                <div style={{ padding: '30px', textAlign: 'center' }}>
                    <h2 style={{
                        margin: '0 0 10px 0',
                        color: 'var(--secondary)',
                        fontFamily: 'var(--font-display)',
                        textTransform: 'uppercase',
                        letterSpacing: '3px',
                        textShadow: '0 0 15px var(--secondary)'
                    }}>
                        Confirm Operation
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Please review the transaction details</p>

                    <div style={{
                        marginTop: '30px',
                        background: 'rgba(255,255,255,0.03)',
                        padding: '20px',
                        borderRadius: '4px',
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                            <span style={{ color: '#5e7a9e' }}>TYPE:</span>
                            <span style={{ color: '#e0e0e0' }}>USDC TRANSFER</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                            <span style={{ color: '#5e7a9e' }}>AMOUNT:</span>
                            <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>{data.amount} USDC</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                            <span style={{ color: '#5e7a9e' }}>TO:</span>
                            <span style={{ color: '#e0e0e0' }}>{data.recipient.substring(0, 6)}...{data.recipient.substring(data.recipient.length - 4)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                            <span style={{ color: '#5e7a9e' }}>⛽ FEE:</span>
                            <span style={{ color: 'var(--warning)' }}>{data.networkFee || "0.00 POL"}</span>
                        </div>
                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '15px 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '1.1rem' }}>
                            <span style={{ color: '#5e7a9e' }}>TOTAL:</span>
                            <span style={{ color: 'var(--primary)', textShadow: '0 0 10px rgba(0,240,255,0.5)' }}>{data.totalDebit || data.amount + " USDC"}</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
                        <button onClick={onCancel} style={{
                            flex: 1, padding: '12px', background: 'transparent',
                            border: '1px solid #333', color: '#fff',
                            fontFamily: 'var(--font-mono)', cursor: 'pointer',
                            textTransform: 'uppercase', letterSpacing: '1px'
                        }}>
                            <span style={{ marginRight: '8px' }}>✕</span> Cancel
                        </button>
                        <button onClick={onConfirm} style={{
                            flex: 1, padding: '12px', background: 'var(--secondary)',
                            border: '1px solid var(--secondary)', color: '#fff',
                            fontFamily: 'var(--font-mono)', cursor: 'pointer',
                            textTransform: 'uppercase', letterSpacing: '1px',
                            fontWeight: 'bold', boxShadow: '0 0 20px rgba(0, 112, 255, 0.4)'
                        }}>
                            Run <span style={{ marginLeft: '8px' }}>➜</span>
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ConfirmationModal;
