import React from 'react';

const Step = ({ label, subLabel, active, completed, color }) => {
    const baseColor = active || completed ? color : 'rgba(255,255,255,0.2)';
    const shadow = active ? `0 0 15px ${color}` : 'none';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', opacity: active || completed ? 1 : 0.4 }}>
            <div style={{
                width: '20px', height: '20px',
                borderRadius: '50%',
                backgroundColor: active ? color : 'transparent',
                border: `2px solid ${active ? color : 'rgba(255,255,255,0.2)'}`,
                boxShadow: shadow,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                {completed && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fff' }} />}
                {active && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#fff' }} />}
            </div>
            <p style={{
                fontSize: '10px',
                textTransform: 'uppercase',
                color: active || completed ? color : 'rgba(255,255,255,0.4)',
                letterSpacing: '1px',
                fontWeight: '900',
                fontStyle: 'italic',
                margin: 0
            }}>
                {label} <span style={{ opacity: 0.7, fontWeight: 'normal' }}>({subLabel})</span>
            </p>
        </div>
    );
};

const ProcessBar = ({ step }) => {
    // step can be 'intent', 'security', 'execution', 'completed', 'idle'

    const steps = ['intent', 'security', 'execution', 'completed'];
    const currentIndex = steps.indexOf(step);

    const isCompleted = (index) => currentIndex > index || step === 'completed';
    const isActive = (index) => currentIndex === index;

    return (
        <div style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 40px',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            background: 'rgba(255,255,255,0.02)'
        }}>
            <Step
                label="Sense" subLabel="Gemini" color="var(--primary)"
                active={step === 'intent'}
                completed={isCompleted(0)}
            />

            <div style={{ flex: 1, height: '2px', background: 'linear-gradient(90deg, var(--primary), rgba(255,255,255,0.1))', margin: '0 24px', opacity: isCompleted(0) ? 1 : 0.2 }} />

            <Step
                label="Verify" subLabel="Guardrail" color="var(--warning)"
                active={step === 'security'}
                completed={isCompleted(1)}
            />

            <div style={{ flex: 1, height: '2px', background: 'rgba(255,255,255,0.1)', margin: '0 24px', opacity: isCompleted(1) ? 1 : 0.2 }} />

            <Step
                label="Act" subLabel="Circle" color="var(--secondary)"
                active={step === 'execution'}
                completed={isCompleted(2)}
            />
        </div>
    );
};

export default ProcessBar;
