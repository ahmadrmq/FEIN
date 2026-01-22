import React from 'react';
import { Shield, User, FileText, List, DollarSign, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const ProtocolCard = ({ icon: Icon, label, subLabel, status }) => {
    let StatusIcon = Clock;
    let statusColor = 'var(--text-secondary)';
    let borderColor = 'rgba(0, 245, 255, 0.2)'; // Default Blue/Cyan border

    if (status === 'approved' || status === 'passed') {
        StatusIcon = CheckCircle;
        statusColor = 'var(--success)';
        borderColor = 'rgba(0, 255, 159, 0.4)'; // Success Green
    } else if (status === 'failed' || status === 'violation' || status === 'flagged') {
        StatusIcon = AlertTriangle;
        statusColor = 'var(--accent)';
        borderColor = 'rgba(255, 0, 85, 0.5)'; // Danger Red
    }

    return (
        <div style={{
            background: 'rgba(6, 11, 26, 0.9)',
            border: `1px solid ${borderColor}`,
            borderRadius: '12px',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            transition: 'all 0.3s ease'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                    padding: '8px',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'var(--text-secondary)'
                }}>
                    <Icon size={18} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '10px', color: 'var(--text-secondary)', letterSpacing: '1px', fontWeight: 'bold' }}>PROTOCOL</span>
                    <span style={{ color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: '500' }}>{label}</span>
                </div>
            </div>
            <StatusIcon size={18} color={statusColor} />
        </div>
    );
};

const ProtocolSidebar = ({ securityState = {} }) => {
    // Default states if undefined
    const { identity = 'pending', policy = 'pending', whitelist = 'pending', solvency = 'pending' } = securityState;

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            height: '100%',
            overflowY: 'auto',
            paddingRight: '4px' // For scrollbar
        }}>
            {/* Sidebar Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', paddingLeft: '4px' }}>
                <Shield size={16} color="var(--primary)" />
                <h3 style={{
                    margin: 0,
                    color: 'var(--primary)',
                    fontSize: '0.8rem',
                    letterSpacing: '2px',
                    textTransform: 'uppercase'
                }}>Security Protocols</h3>
            </div>

            {/* Protocol Cards */}
            <ProtocolCard
                icon={User}
                label="Identity Verified"
                status={identity}
            />
            <ProtocolCard
                icon={FileText}
                label="Spending Policy"
                status={policy}
            />
            <ProtocolCard
                icon={List}
                label="Recipient Whitelist"
                status={whitelist}
            />
            <ProtocolCard
                icon={DollarSign}
                label="Treasury Solvency"
                status={solvency}
            />
        </div>
    );
};

export default ProtocolSidebar;
