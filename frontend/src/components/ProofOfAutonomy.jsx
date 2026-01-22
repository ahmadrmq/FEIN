import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, CheckCircle, Shield, ArrowLeft, Terminal, FileCheck, UserCheck, List, X } from 'lucide-react';

const PolicyDetail = ({ policy, onBack }) => {
    const getDetails = (p) => {
        switch (p) {
            case 'Identity':
                return {
                    icon: UserCheck,
                    title: 'Identity Verification',
                    logs: [
                        { label: 'Signer', value: '0xAgent...Wallet' },
                        { label: 'Auth Token', value: 'VALID (JWT-256)' },
                        { label: 'Role', value: 'ADMINISTRATOR' },
                        { label: 'Status', value: 'VERIFIED', color: 'var(--success)' }
                    ]
                };
            case 'Policy':
                return {
                    icon: FileCheck,
                    title: 'Spending Policy',
                    logs: [
                        { label: 'Asset', value: 'USDC (Polygon)' },
                        { label: 'Request Amount', value: '0.100000' },
                        { label: 'Daily Limit', value: '5.000000' },
                        { label: 'Limit Check', value: '0.1 < 5.0 [PASS]', color: 'var(--success)' }
                    ]
                };
            case 'Whitelist':
                return {
                    icon: List,
                    title: 'Address Whitelist',
                    logs: [
                        { label: 'Recipient', value: '0xD4c0...daae' },
                        { label: 'List ID', value: 'TRUSTED_VENDORS_V1' },
                        { label: 'Risk Score', value: '0/100 (LOW)' },
                        { label: 'Status', value: 'APPROVED', color: 'var(--success)' }
                    ]
                };
            default: return {};
        }
    };

    const { icon: Icon, title, logs } = getDetails(policy);

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: 0 }}>
                    <ArrowLeft size={20} />
                </button>
                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{title}</span>
            </div>

            <div className="glass-panel" style={{ flex: 1, padding: '20px', background: 'rgba(0,0,0,0.5)', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Terminal size={14} /> VERIFICATION LOGS
                </div>
                {logs?.map((log, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>{log.label}:</span>
                        <span style={{ color: log.color || 'var(--text-primary)' }}>{log.value}</span>
                    </div>
                ))}

                <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                    <Icon size={48} color="var(--success)" style={{ opacity: 0.2 }} />
                </div>
            </div>
        </motion.div>
    );
};

const ProofOfAutonomy = ({ data, onClose }) => {
    const [selectedPolicy, setSelectedPolicy] = useState(null);

    if (!data) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000
        }} onClick={onClose}>

            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={e => e.stopPropagation()}
                style={{
                    width: '600px', height: '650px',
                    background: '#020408',
                    border: '2px solid var(--success)',
                    boxShadow: '0 0 80px rgba(0, 255, 157, 0.25)',
                    display: 'flex', flexDirection: 'column',
                    position: 'relative',
                    clipPath: 'polygon(10% 0, 90% 0, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0 90%, 0 10%)'
                }}
            >
                {/* Header Line */}
                <div style={{
                    position: 'absolute', top: '20px', left: 0, right: 0, height: '2px',
                    background: 'linear-gradient(90deg, transparent, var(--success), transparent)'
                }}></div>

                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--success)',
                        cursor: 'pointer',
                        zIndex: 10
                    }}
                >
                    <X size={24} />
                </button>

                <div style={{ padding: '40px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <AnimatePresence mode='wait'>
                        {!selectedPolicy ? (
                            <motion.div
                                key="main"
                                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                                style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                            >
                                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                                    <div style={{
                                        width: '80px', height: '80px', borderRadius: '50%',
                                        border: '2px solid var(--success)', margin: '0 auto 20px',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        boxShadow: '0 0 20px rgba(0,255,157,0.3)'
                                    }}>
                                        <CheckCircle size={40} color="var(--success)" />
                                    </div>
                                    <h2 style={{
                                        color: 'var(--success)', margin: 0, textTransform: 'uppercase',
                                        letterSpacing: '3px', fontFamily: 'var(--font-display)', fontSize: '1.5rem',
                                        textShadow: '0 0 10px var(--success)'
                                    }}>
                                        Proof of Autonomy
                                    </h2>
                                    <p style={{ color: '#5e7a9e', fontSize: '0.85rem', marginTop: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        Execution Verified on Chain
                                    </p>
                                </div>

                                <div style={{
                                    background: 'rgba(0, 255, 157, 0.03)',
                                    border: '1px solid rgba(0, 255, 157, 0.1)',
                                    padding: '20px', marginBottom: '30px'
                                }}>
                                    <div style={{ fontSize: '0.7rem', color: '#5e7a9e', marginBottom: '8px', textTransform: 'uppercase' }}>Transaction Hash</div>
                                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#e0e0e0', wordBreak: 'break-all' }}>
                                        {data.id}
                                    </div>
                                </div>

                                <div style={{ marginBottom: 'auto' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>
                                        <Shield size={14} color="var(--success)" />
                                        <span style={{ fontSize: '0.8rem', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px' }}>Policy Layers Passed:</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                        {data.policies.map(p => (
                                            <button
                                                key={p}
                                                onClick={() => setSelectedPolicy(p)}
                                                style={{
                                                    background: 'transparent',
                                                    border: '1px solid rgba(0, 255, 157, 0.4)',
                                                    color: 'var(--success)',
                                                    padding: '8px 12px',
                                                    fontSize: '0.75rem',
                                                    fontFamily: 'var(--font-mono)',
                                                    cursor: 'pointer',
                                                    display: 'flex', alignItems: 'center', gap: '6px',
                                                    textTransform: 'uppercase'
                                                }}
                                            >
                                                {p} <ExternalLink size={10} />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <a
                                    href={data.explorer}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'block', width: '100%', padding: '15px',
                                        background: 'var(--success)', color: '#000',
                                        textAlign: 'center', textDecoration: 'none',
                                        fontFamily: 'var(--font-mono)', fontWeight: 'bold',
                                        textTransform: 'uppercase', letterSpacing: '2px',
                                        marginTop: '20px',
                                        boxShadow: '0 0 30px rgba(0, 255, 157, 0.4)',
                                        clipPath: 'polygon(5% 0, 100% 0, 100% 80%, 95% 100%, 0 100%, 0 20%)',
                                        transition: 'transform 0.2s'
                                    }}
                                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'}
                                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    View on Block Explorer <ExternalLink size={16} style={{ marginBottom: '-2px' }} />
                                </a>
                            </motion.div>
                        ) : (
                            <PolicyDetail key="detail" policy={selectedPolicy} onBack={() => setSelectedPolicy(null)} />
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};

export default ProofOfAutonomy;
