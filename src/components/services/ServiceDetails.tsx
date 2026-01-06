/**
 * Service Details component showing detailed information and history
 */

import React, { useMemo } from 'react';
import { Service, StatusHistory } from '../../types';
import { Card } from '../ui/Card';
import { StatusIndicator } from '../ui/StatusIndicator';
import { Badge } from '../ui/Badge';
import { formatResponseTime, formatUptime, getStatusTextColor } from '../../services/statistics';
import { generateStatusHistory, generateUptimeData } from '../../services/mockData';
import { Clock, Activity, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { UptimeChart } from '../charts/UptimeChart';
import { StatusTimeline } from '../charts/StatusTimeline';

interface ServiceDetailsProps {
  service: Service;
}

export const ServiceDetails: React.FC<ServiceDetailsProps> = ({ service }) => {
  // Generate history data (in real app, this would come from API)
  const history = useMemo(() => generateStatusHistory(service, 24), [service]);
  const uptimeData = useMemo(() => generateUptimeData(service, 7), [service]);

  const statusColor = getStatusTextColor(service.status);
  const lastChecked = new Date(service.lastChecked).toLocaleString();

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link to="/">
        <Button variant="ghost" size="sm">
          <ArrowLeft size={16} className="mr-2" />
          Back to Dashboard
        </Button>
      </Link>

      {/* Service Header */}
      <Card>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <StatusIndicator status={service.status} size="lg" showPulse={true} />
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {service.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {service.description}
              </p>
            </div>
          </div>
          <Badge status={service.status}>
            {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
          </Badge>
        </div>

        {/* Service Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={18} className="text-gray-500 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Response Time</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatResponseTime(service.responseTime)}
            </p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Activity size={18} className="text-gray-500 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Uptime</span>
            </div>
            <p className={`text-2xl font-bold ${statusColor}`}>
              {formatUptime(service.uptime)}
            </p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Category</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {service.category}
            </p>
          </div>
        </div>

        {service.endpoint && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Endpoint:</span> {service.endpoint}
            </p>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Last checked: {lastChecked}
          </p>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UptimeChart data={uptimeData} serviceName={service.name} />
        <StatusTimeline history={history} serviceName={service.name} />
      </div>
    </div>
  );
};

