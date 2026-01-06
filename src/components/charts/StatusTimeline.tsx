/**
 * Status Timeline chart showing status changes over time
 */

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { StatusHistory } from '../../types';
import { Card } from '../ui/Card';
import { History } from 'lucide-react';

interface StatusTimelineProps {
  history: StatusHistory[];
  serviceName: string;
}

// Color mapping for status
const STATUS_COLORS: Record<string, string> = {
  online: '#10B981',
  degraded: '#F59E0B',
  offline: '#EF4444',
};

export const StatusTimeline: React.FC<StatusTimelineProps> = ({ history, serviceName }) => {
  if (history.length === 0) {
    return (
      <Card title="Status Timeline">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No status history available.
          </p>
        </div>
      </Card>
    );
  }

  // Group by hour for better visualization
  const chartData = history.map((item, index) => {
    const date = new Date(item.timestamp);
    return {
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: item.status,
      responseTime: item.responseTime,
      statusValue: item.status === 'online' ? 1 : item.status === 'degraded' ? 0.5 : 0,
    };
  });

  return (
    <Card 
      title="Status Timeline (24 Hours)"
      subtitle={`${serviceName} status changes over the last 24 hours`}
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="time"
            stroke="#6b7280"
            style={{ fontSize: '10px' }}
            angle={-45}
            textAnchor="end"
            height={80}
          />
          <YAxis
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            domain={[0, 1]}
            tickFormatter={(value) => {
              if (value === 1) return 'Online';
              if (value === 0.5) return 'Degraded';
              return 'Offline';
            }}
          />
          <Tooltip
            formatter={(value: number, name: string, props: any) => {
              if (name === 'statusValue') {
                return [
                  props.payload.status.charAt(0).toUpperCase() + props.payload.status.slice(1),
                  'Status'
                ];
              }
              return [value, name];
            }}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Bar dataKey="statusValue" name="Status">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

