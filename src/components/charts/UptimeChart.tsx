/**
 * Uptime Chart component showing uptime percentage over time
 */

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { UptimeDataPoint } from '../../types';
import { Card } from '../ui/Card';
import { TrendingUp } from 'lucide-react';

interface UptimeChartProps {
  data: UptimeDataPoint[];
  serviceName: string;
}

export const UptimeChart: React.FC<UptimeChartProps> = ({ data, serviceName }) => {
  if (data.length === 0) {
    return (
      <Card title="Uptime History">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No uptime data available.
          </p>
        </div>
      </Card>
    );
  }

  const chartData = data.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    uptime: item.uptime,
  }));

  return (
    <Card 
      title="Uptime History (7 Days)"
      subtitle={`${serviceName} uptime percentage over the last week`}
    >
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            domain={[0, 100]}
            label={{ value: 'Uptime (%)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip
            formatter={(value: number) => `${value.toFixed(2)}%`}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="uptime"
            stroke="#10B981"
            strokeWidth={2}
            dot={{ fill: '#10B981', r: 4 }}
            name="Uptime %"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

