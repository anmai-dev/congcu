import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from 'recharts';
import './Tksach.scss';

const Tksach = () => {
    const salesData = [
        { name: 'Shitsurenshita node Vtuber Haj...', quantity: 4 },
        { name: 'DÁM NGHĨ LỚN', quantity: 3 },
        { name: 'Steve Jobs', quantity: 3 },
        { name: 'Mushoku Tensei - Isekai Ittara...', quantity: 3 },
        { name: 'Dược sự tự sự', quantity: 3 },
    ];

    const revenueData = [
        { name: 'Shitsurenshita node Vtuber Haj...', value: 35, color: '#1e40af' },
        { name: 'DÁM NGHĨ LỚN', value: 25, color: '#ec4899' },
        { name: 'Steve Jobs', value: 20, color: '#3b82f6' },
        { name: 'Mushoku Tensei - Isekai Ittara...', value: 12, color: '#10b981' },
        { name: 'Dược sự tự sự', value: 8, color: '#92400e' },
    ];

    const COLORS = revenueData.map((item) => item.color);

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="custom-tooltip">
                    <p className="custom-tooltip__label">{payload[0].name}</p>
                    <p className="custom-tooltip__value">
                        {payload[0].value} {payload[0].dataKey === 'quantity' ? 'cuốn' : '%'}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="book-stats">
            <div className="book-stats__header">
                <div className="book-stats__breadcrumb">&gt; Thống Kê Sách Bán Chạy</div>
                <h1 className="book-stats__title">Thống Kê Sách Bán Chạy</h1>
            </div>

            <div className="book-stats__container">
                <div className="book-stats__charts">
                    <div className="chart-card">
                        <h2 className="chart-card__title">Top Sách Theo Số Lượng Bán</h2>
                        <div className="chart-card__content">
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart
                                    data={salesData}
                                    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e8e0ff" />
                                    <XAxis
                                        dataKey="name"
                                        angle={-45}
                                        textAnchor="end"
                                        height={100}
                                        tick={{ fontSize: 12, fill: '#6a6d82' }}
                                    />
                                    <YAxis
                                        domain={[0, 4]}
                                        tick={{ fontSize: 12, fill: '#6a6d82' }}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Bar
                                        dataKey="quantity"
                                        radius={[8, 8, 0, 0]}
                                    >
                                        {salesData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={
                                                    index === 0
                                                        ? '#9c5af8'
                                                        : index === 1
                                                            ? '#ec4899'
                                                            : index === 2
                                                                ? '#92400e'
                                                                : index === 3
                                                                    ? '#10b981'
                                                                    : '#3b82f6'
                                                }
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="chart-card">
                        <h2 className="chart-card__title">Top Sách Theo Doanh Thu</h2>
                        <div className="chart-card__content">
                            <div className="chart-card__legend">
                                {revenueData.map((item, index) => (
                                    <div key={index} className="legend-item">
                                        <div
                                            className="legend-item__color"
                                            style={{ backgroundColor: item.color }}
                                        ></div>
                                        <span className="legend-item__label">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="chart-card__donut">
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={revenueData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={100}
                                            paddingAngle={2}
                                            dataKey="value"
                                        >
                                            {revenueData.map((entry, index) => (
                                                <Cell
                                                    key={`cell-${index}`}
                                                    fill={COLORS[index]}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<CustomTooltip />} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tksach;

