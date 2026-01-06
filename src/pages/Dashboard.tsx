/**
 * Dashboard Page - Main system status overview
 */

import React from 'react';
import { useServices } from '../hooks/useServices';
import { calculateSystemStats } from '../services/statistics';
import { ServiceList } from '../components/services/ServiceList';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Activity, Server, AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';
import { formatResponseTime, formatUptime } from '../services/statistics';

export const Dashboard: React.FC = () => {
  const { services, loading, error, lastUpdate, refreshServices } = useServices();
  const stats = calculateSystemStats(services);

  const lastUpdateTime = new Date(lastUpdate).toLocaleTimeString();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Status</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Real-time monitoring of all system services
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Last update: {lastUpdateTime}
          </span>
          <Button variant="outline" size="sm" onClick={refreshServices}>
            <RefreshCw size={16} className="mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-center gap-2">
          <AlertCircle className="text-red-600 dark:text-red-400" size={20} />
          <p className="text-red-800 dark:text-red-300">{error}</p>
        </div>
      )}

      {/* System Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Services</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {stats.totalServices}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Server className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Online</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
                {stats.onlineServices}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Degraded</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">
                {stats.degradedServices}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <AlertCircle className="text-yellow-600 dark:text-yellow-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Offline</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">
                {stats.offlineServices}
              </p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
              <AlertCircle className="text-red-600 dark:text-red-400" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Response Time</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {formatResponseTime(stats.averageResponseTime)}
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Activity className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Overall Uptime</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {formatUptime(stats.overallUptime)}
              </p>
            </div>
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
              <Activity className="text-indigo-600 dark:text-indigo-400" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Services List */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">All Services</h2>
        <ServiceList services={services} isLoading={loading} />
      </div>
    </div>
  );
};

