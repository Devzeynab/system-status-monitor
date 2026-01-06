/**
 * Service Card component for displaying individual service status
 */

import React from 'react';
import { Service } from '../../types';
import { Card } from '../ui/Card';
import { StatusIndicator } from '../ui/StatusIndicator';
import { Badge } from '../ui/Badge';
import { formatResponseTime, formatUptime, getStatusTextColor } from '../../services/statistics';
import { Clock, Activity, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const statusColor = getStatusTextColor(service.status);
  const lastChecked = new Date(service.lastChecked).toLocaleTimeString();

  return (
    <Link to={`/service/${service.id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <StatusIndicator status={service.status} size="md" showPulse={true} />
              <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                {service.name}
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              {service.description}
            </p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                <Clock size={14} />
                <span>{formatResponseTime(service.responseTime)}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                <Activity size={14} />
                <span>{formatUptime(service.uptime)}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge status={service.status}>
              {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
            </Badge>
            {service.endpoint && (
              <ExternalLink size={14} className="text-gray-400" />
            )}
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>{service.category}</span>
            <span>Last checked: {lastChecked}</span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

