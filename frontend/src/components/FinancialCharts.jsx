import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
    { name: '1000', uv: 4000, pv: 2400 },
    { name: '2045', uv: 3000, pv: 1398 },
    { name: '21005', uv: 2000, pv: 9800 },
    { name: '11105', uv: 2780, pv: 3908 },
    { name: '65505', uv: 1890, pv: 4800 },
];

const FinancialCharts = () => {
    return (
        <div className="hud-panel" style={{ flex: 1, padding: '10px' }}>
            <div className="hud-title">
                <span>Treasury Analytics</span>
                <div style={{ flex: 1 }}></div>
                <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>LIVE</span>
            </div>
            <div style={{ flex: 1, width: '100%', minHeight: '150px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis dataKey="name" stroke="#5e7a9e" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#5e7a9e" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'rgba(3, 4, 7, 0.9)', borderColor: '#00f0ff', color: '#fff' }}
                            itemStyle={{ color: '#00f0ff' }}
                            cursor={{ fill: 'rgba(0, 240, 255, 0.1)' }}
                        />
                        <Bar dataKey="pv" fill="#00f0ff" barSize={20} radius={[2, 2, 0, 0]} />
                        <Bar dataKey="uv" fill="#0070ff" barSize={20} radius={[2, 2, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default FinancialCharts;
