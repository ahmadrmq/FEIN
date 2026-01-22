import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const initialData = [
    { name: 'A', val: 400 },
    { name: 'B', val: 300 },
    { name: 'C', val: 550 },
    { name: 'D', val: 450 },
    { name: 'E', val: 600 },
    { name: 'F', val: 500 },
    { name: 'G', val: 700 },
    { name: 'H', val: 550 },
];

const NetworkActivity = () => {
    const [chartData, setChartData] = React.useState(initialData);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setChartData(prev => {
                const newData = [...prev.slice(1), {
                    name: 'X',
                    val: Math.floor(Math.random() * 400) + 300
                }];
                return newData;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="hud-panel" style={{ flex: 1, padding: '10px' }}>
            <div className="hud-title">
                Network Activity
            </div>
            <div style={{ flex: 1, width: '100%', minHeight: '150px' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <XAxis dataKey="name" hide />
                        <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'rgba(3, 4, 7, 0.9)', borderColor: '#00f0ff' }}
                            itemStyle={{ color: '#00f0ff' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="val"
                            stroke="#00f0ff"
                            strokeWidth={2}
                            dot={{ r: 4, fill: '#00f0ff', strokeWidth: 0 }}
                            activeDot={{ r: 6, fill: '#fff' }}
                            animationDuration={300}
                        />
                        <Line
                            type="monotone"
                            dataKey="val"
                            stroke="#0070ff"
                            strokeWidth={4}
                            strokeOpacity={0.3}
                            dot={false}
                            animationDuration={300}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default NetworkActivity;
