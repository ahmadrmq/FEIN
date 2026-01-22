import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, ArrowRight, X } from 'lucide-react';

const HistoryModal = ({ history, onSelect, onClose }) => {
    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 999
        }} onClick={onClose}>
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={e => e.stopPropagation()}
                className="glass-panel"
                style={{
                    width: '500px', maxHeight: '600px',
                    padding: '0',
                    display: 'flex', flexDirection: 'column',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 0 40px rgba(0,0,0,0.5)'
                }}
            >
                {/* Header */}
                <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Clock size={20} color="var(--primary)" />
                        <h3 style={{ margin: 0, color: 'var(--text-primary)', letterSpacing: '1px' }}>TRANSACTION HISTORY</h3>
                    </div>
                </div>

                {/* List */}
                <div style={{ padding: '10px', overflowY: 'auto' }}>
                    {history.length === 0 ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            No transactions recorded yet.
                        </div>
                    ) : (
                        history.map((tx, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)', x: 5 }}
                                onClick={() => onSelect(tx)}
                                style={{
                                    padding: '15px', borderRadius: '6px', cursor: 'pointer',
                                    marginBottom: '8px', border: '1px solid rgba(255,255,255,0.05)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{
                                        width: '32px', height: '32px', borderRadius: '50%',
                                        background: 'rgba(0, 255, 157, 0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <CheckCircle size={16} color="var(--success)" />
                                    </div>
                                    <div>
                                        <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem', marginBottom: '4px' }}>
                                            Payment Executed
                                        </div>
                                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                            TX: {tx.id.substring(0, 18)}...
                                        </div>
                                    </div>
                                </div>
                                <ArrowRight size={16} color="var(--text-secondary)" />
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div style={{ padding: '15px', borderTop: '1px solid var(--border-color)', textAlign: 'right' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        TOTAL EXECUTED: <b style={{ color: 'var(--text-primary)' }}>{history.length}</b>
                    </span>
                </div>

            </motion.div>
        </div>
    );
};

export default HistoryModal;
