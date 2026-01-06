/**
 * Statistics calculation service
 * Computes system-wide statistics from service data
 */

import { Service, SystemStats } from '../types';

/**
 * Calculate system-wide statistics
 */
export const calculateSystemStats = (services: Service[]): SystemStats => {
  const totalServices = services.length;
  const onlineServices = services.filter(s => s.status === 'online').length;
  const offlineServices = services.filter(s => s.status === 'offline').length;
  const degradedServices = services.filter(s => s.status === 'degraded').length;

  // Calculate average response time (only for online/degraded services)
  const respondingServices = services.filter(s => s.status !== 'offline');
  const averageResponseTime = respondingServices.length > 0
    ? respondingServices.reduce((sum, s) => sum + s.responseTime, 0) / respondingServices.length
    : 0;

  // Calculate overall uptime (average of all service uptimes)
  const overallUptime = services.length > 0
    ? services.reduce((sum, s) => sum + s.uptime, 0) / services.length
    : 0;

  return {
    totalServices,
    onlineServices,
    offlineServices,
    degradedServices,
    averageResponseTime: Math.round(averageResponseTime),
    overallUptime: Math.round(overallUptime * 10) / 10,
  };
};

/**
 * Format response time for display
 */
export const formatResponseTime = (ms: number): string => {
  if (ms === 0) return 'N/A';
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
};

/**
 * Format uptime percentage for display
 */
export const formatUptime = (percentage: number): string => {
  return `${percentage.toFixed(2)}%`;
};

/**
 * Get status color class
 */
export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'online':
      return 'bg-green-500';
    case 'degraded':
      return 'bg-yellow-500';
    case 'offline':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

/**
 * Get status text color class
 */
export const getStatusTextColor = (status: string): string => {
  switch (status) {
    case 'online':
      return 'text-green-600 dark:text-green-400';
    case 'degraded':
      return 'text-yellow-600 dark:text-yellow-400';
    case 'offline':
      return 'text-red-600 dark:text-red-400';
    default:
      return 'text-gray-600 dark:text-gray-400';
  }
};

/**
 * Get status badge color class
 */
export const getStatusBadgeColor = (status: string): string => {
  switch (status) {
    case 'online':
      return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
    case 'degraded':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
    case 'offline':
      return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  }
};

