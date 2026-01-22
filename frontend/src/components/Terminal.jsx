import React, { useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Cpu, AlertCircle, ArrowRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LogItem = ({ log }) => {
    const { type, data } = log;

    let content = null;
    const itemStyle = { padding: '8px 0', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', lineHeight: '1.4' };

    // Helper for styled prefixes
    const Prefix = ({ text, color }) => (
        <span style={{
            color: color || 'var(--text-secondary)',
            fontWeight: 'bold',
            marginRight: '8px',
            textShadow: color ? `0 0 5px ${color}` : 'none'
        }}>
            [{text}]
        </span>
    );

    if (type === 'user') {
        content = (
            <div style={{ ...itemStyle, color: '#fff', display: 'flex', gap: '10px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>&gt;</span>
                <span>{data}</span>
            </div>
        );
    } else if (type === 'thought') {
        // [INTENT] or [SENSE] simulation
        const isIntent = data.text?.includes("intent") || data.includes?.("intent");
        content = (
            <div style={{ ...itemStyle, color: 'var(--text-secondary)', display: 'flex' }}>
                <Prefix text={isIntent ? "INTENT" : "SENSE"} color={isIntent ? "var(--primary)" : "var(--warning)"} />
                <span>{data.text || data}</span>
            </div>
        );
    } else if (type === 'tool_start') {
        content = (
            <div style={{ ...itemStyle, color: 'var(--text-primary)', display: 'flex' }}>
                <Prefix text="ACT" color="var(--secondary)" />
                <span>Executing: {data.name}</span>
            </div>
        );
    } else if (type === 'tool_end') {
        content = (
            <div style={{ ...itemStyle, color: 'var(--text-secondary)', display: 'flex', marginLeft: '0' }}>
                <Prefix text="VERIFY" color="var(--success)" />
                <span>Result: {JSON.stringify(data.result).substring(0, 50)}...</span>
            </div>
        );
    } else if (type === 'transaction_success' || (type === 'response' && data.includes('Confir'))) {
        content = (
            <div style={{ ...itemStyle, color: 'var(--success)', display: 'flex' }}>
                <Prefix text="SUCCESS" color="#00ff9d" />
                <span>{data}</span>
            </div>
        );
    } else if (type === 'response') {
        content = (
            <div style={{ ...itemStyle, borderLeft: '3px solid var(--primary)', paddingLeft: '15px', margin: '10px 0', color: 'var(--text-primary)' }}>
                {data}
            </div>
        );
    } else if (type === 'error') {
        content = (
            <div style={{ ...itemStyle, color: 'var(--error)', display: 'flex' }}>
                <Prefix text="ALERT" color="var(--accent)" />
                <span className="glitch-text">{data}</span>
            </div>
        );
    } else if (type === 'log') {
        content = <div style={{ ...itemStyle, color: 'var(--text-secondary)' }}>{data.text}</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
        >
            {content}
        </motion.div>
    );
};

const Terminal = ({ logs }) => {
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column' }}>
            <AnimatePresence>
                {logs.map((log, i) => (
                    <LogItem key={i} log={log} />
                ))}
            </AnimatePresence>
            <div ref={bottomRef} />
        </div>
    );
};

export default Terminal;
