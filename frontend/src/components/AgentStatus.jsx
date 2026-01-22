import React from 'react';
import { Wifi, Wallet, Activity, Clock } from 'lucide-react';

const AgentStatus = ({ status, balance, historyCount, onOpenHistory }) => {
    return (
        <div style={{ display: 'flex', gap: '30px', fontSize: '0.9rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={16} color="var(--primary)" />
                <span style={{ color: 'var(--text-secondary)' }}>STATUS:</span>
                <span style={{ color: status === 'IDLE' ? 'var(--text-primary)' : 'var(--success)', textTransform: 'uppercase' }}>{status}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wallet size={16} color="var(--secondary)" />
                <span style={{ color: 'var(--text-secondary)' }}>TREASURY:</span>
                <span style={{ color: 'var(--text-primary)' }}>{balance} USDC</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wifi size={16} color="var(--success)" />
                <span style={{ color: 'var(--text-secondary)' }}>NET:</span>
                <span style={{ color: 'var(--text-primary)' }}>ARC TESTNET</span>
            </div>

            {historyCount > 0 && (
                <button
                    onClick={onOpenHistory}
                    style={{
                        background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)',
                        color: 'var(--text-primary)', padding: '5px 12px', borderRadius: '4px',
                        cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold',
                        display: 'flex', alignItems: 'center', gap: '6px'
                    }}
                >
                    <Clock size={14} /> HISTORY ({historyCount})
                </button>
            )}
        </div>
    );
};

export default AgentStatus;
