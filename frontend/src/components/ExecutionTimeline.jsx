import React from 'react';
import { motion } from 'framer-motion';
import { Brain, ShieldCheck, Activity } from 'lucide-react';

const steps = [
    { id: 'intent', label: 'Analyzing Intent', icon: Brain },
    { id: 'security', label: 'Security Audit', icon: ShieldCheck },
    { id: 'execution', label: 'On-chain Execution', icon: Activity },
];

const ExecutionTimeline = ({ currentStep }) => {
    // currentStep can be 'idle', 'intent', 'security', 'execution', 'completed'

    const getStepStatus = (stepId) => {
        if (currentStep === 'idle') return 'pending';
        const states = ['intent', 'security', 'execution', 'completed'];
        const currentIndex = states.indexOf(currentStep);
        const stepIndex = states.indexOf(stepId);

        if (currentIndex > stepIndex) return 'completed';
        if (currentIndex === stepIndex) return 'active';
        return 'pending';
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 10px' }}>
            {steps.map((step, index) => {
                const status = getStepStatus(step.id);
                const color = status === 'active' ? 'var(--primary)' : status === 'completed' ? 'var(--success)' : 'var(--text-secondary)';

                return (
                    <React.Fragment key={step.id}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', position: 'relative', zIndex: 1 }}>
                            <motion.div
                                initial={false}
                                animate={{
                                    backgroundColor: status === 'active' ? 'rgba(0, 240, 255, 0.1)' : 'transparent',
                                    borderColor: color,
                                    scale: status === 'active' ? 1.1 : 1
                                }}
                                style={{
                                    width: '36px', height: '36px',
                                    borderRadius: '50%',
                                    border: `2px solid ${color}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    background: 'var(--root-bg)'
                                }}
                            >
                                <step.icon size={16} color={color} />
                            </motion.div>
                            <div style={{ fontSize: '0.75rem', color: color }}>{step.label}</div>
                        </div>
                        {index < steps.length - 1 && (
                            <div style={{ flex: 1, height: '2px', background: 'var(--border-color)', margin: '0 10px', marginBottom: '20px', position: 'relative' }}>
                                <motion.div
                                    animate={{ width: status === 'completed' ? '100%' : '0%' }}
                                    style={{ height: '100%', background: 'var(--success)', position: 'absolute', top: 0, left: 0 }}
                                />
                            </div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default ExecutionTimeline;
