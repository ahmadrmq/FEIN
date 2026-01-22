import React from 'react';
import { Shield, CheckCircle, Clock, XCircle, UserCheck, FileText, List, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    show: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const StatusItem = ({ label, status, Icon }) => {
    let color = 'var(--text-secondary)';
    let StatusIcon = Clock; // Default pending

    if (status === 'processing') {
        color = 'var(--primary)';
        StatusIcon = Clock; // Could use spinner
    } else if (status === 'passed') {
        color = 'var(--success)';
        StatusIcon = CheckCircle;
    } else if (status === 'failed') {
        color = 'var(--error)';
        StatusIcon = XCircle;
    }

    return (
        <motion.div
            className="glass-panel"
            variants={itemVariants}
            animate={{
                borderColor: status === 'processing' ? 'var(--primary)' :
                    status === 'passed' ? 'var(--success)' :
                        status === 'failed' ? 'var(--error)' : 'var(--border-color)',
                scale: status === 'processing' ? 1.02 : 1,
                backgroundColor: status === 'processing' ? 'rgba(0, 240, 255, 0.05)' : 'rgba(13, 13, 25, 0.4)'
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
                padding: '12px',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
            }}
        >
            <div style={{ color: color }}>
                <Icon size={20} />
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>PROTOCOL</div>
                <div style={{ fontSize: '0.9rem', color: status === 'processing' ? 'var(--primary)' : 'var(--text-primary)' }}>
                    {label}
                </div>
            </div>
            <StatusIcon size={16} color={color} className={status === 'processing' ? 'spin-slow' : ''} />
        </motion.div>
    );
};

const SecurityMonitor = ({ securityState }) => {
    // securityState = { identity: 'pending', policy: 'pending', whitelist: 'pending', solvency: 'pending' }

    return (
        <div style={{ padding: '20px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: 'var(--primary)' }}>
                <Shield size={20} />
                <h3 style={{ margin: 0, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Security Protocols</h3>
            </div>

            <motion.div
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0 },
                    show: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.2
                        }
                    }
                }}
            >
                <StatusItem label="Identity Verified" status={securityState.identity} Icon={UserCheck} />
                <StatusItem label="Spending Policy" status={securityState.policy} Icon={FileText} />
                <StatusItem label="Recipient Whitelist" status={securityState.whitelist} Icon={List} />
                <StatusItem label="Treasury Solvency" status={securityState.solvency} Icon={DollarSign} />
            </motion.div>
        </div>
    );
};

export default SecurityMonitor;
