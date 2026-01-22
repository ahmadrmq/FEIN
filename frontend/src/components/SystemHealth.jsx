import React from 'react';

const Gauge = ({ label, value, color }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
        <div style={{ position: 'relative', width: '60px', height: '60px' }}>
            <svg width="60" height="60" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1a2b4b" strokeWidth="8" />
                <circle
                    cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="8"
                    strokeDasharray={`${value * 2.51} 251`}
                    strokeDashoffset="0"
                    transform="rotate(-90 50 50)"
                    style={{ transition: 'stroke-dasharray 0.5s ease' }}
                />
            </svg>
            <div style={{
                position: 'absolute', top: '0', left: '0', width: '100%', height: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: color
            }}>
                {value}%
            </div>
        </div>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>{label}</span>
    </div>
);

const SystemHealth = () => {
    const [values, setValues] = React.useState({ nodes: 98, bandwidth: 45, memory: 72 });

    React.useEffect(() => {
        const interval = setInterval(() => {
            setValues({
                nodes: Math.min(100, Math.max(90, Math.floor(Math.random() * 10) + 90)),
                bandwidth: Math.min(100, Math.max(20, Math.floor(Math.random() * 60) + 20)),
                memory: Math.min(100, Math.max(40, Math.floor(Math.random() * 40) + 40))
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="hud-panel" style={{ flex: 1, padding: '10px' }}>
            <div className="hud-title">Multi-rail Failover Status</div>
            <div style={{
                flex: 1, display: 'flex', justifyContent: 'space-around', alignItems: 'center',
                padding: '10px 0'
            }}>
                <Gauge label="NODES" value={values.nodes} color="var(--success)" />
                <Gauge label="BANDWIDTH" value={values.bandwidth} color="var(--primary)" />
                <Gauge label="MEMORY" value={values.memory} color="var(--warning)" />
            </div>
        </div>
    );
};

export default SystemHealth;
