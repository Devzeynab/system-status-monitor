/**
 * Mock data service for simulating service status
 * Simulates real-time updates with random status changes
 */

import { Service, ServiceStatus, StatusHistory } from '../types';

// Initial service definitions
const SERVICE_DEFINITIONS = [
  {
    id: 'api-main',
    name: 'Main API',
    description: 'Primary REST API service',
    category: 'API',
    endpoint: 'https://api.example.com/health',
  },
  {
    id: 'api-auth',
    name: 'Authentication API',
    description: 'User authentication and authorization',
    category: 'Auth',
    endpoint: 'https://auth.example.com/health',
  },
  {
    id: 'database-primary',
    name: 'Primary Database',
    description: 'Main PostgreSQL database cluster',
    category: 'Database',
  },
  {
    id: 'database-replica',
    name: 'Database Replica',
    description: 'Read replica for load balancing',
    category: 'Database',
  },
  {
    id: 'payment-gateway',
    name: 'Payment Gateway',
    description: 'Payment processing service',
    category: 'Payments',
    endpoint: 'https://payments.example.com/health',
  },
  {
    id: 'cache-redis',
    name: 'Redis Cache',
    description: 'In-memory cache and session store',
    category: 'Cache',
  },
  {
    id: 'cdn',
    name: 'CDN Service',
    description: 'Content delivery network',
    category: 'Infrastructure',
    endpoint: 'https://cdn.example.com/health',
  },
  {
    id: 'email-service',
    name: 'Email Service',
    description: 'Transactional email delivery',
    category: 'Communication',
    endpoint: 'https://email.example.com/health',
  },
];

/**
 * Generate a random status based on probability
 * 85% online, 10% degraded, 5% offline
 */
const generateRandomStatus = (): ServiceStatus => {
  const rand = Math.random();
  if (rand < 0.85) return 'online';
  if (rand < 0.95) return 'degraded';
  return 'offline';
};

/**
 * Generate response time based on status
 */
const generateResponseTime = (status: ServiceStatus): number => {
  switch (status) {
    case 'online':
      return Math.floor(Math.random() * 100) + 10; // 10-110ms
    case 'degraded':
      return Math.floor(Math.random() * 500) + 200; // 200-700ms
    case 'offline':
      return 0; // No response
    default:
      return 0;
  }
};

/**
 * Calculate uptime percentage based on status
 */
const calculateUptime = (status: ServiceStatus): number => {
  switch (status) {
    case 'online':
      return Math.random() * 5 + 95; // 95-100%
    case 'degraded':
      return Math.random() * 10 + 85; // 85-95%
    case 'offline':
      return Math.random() * 20; // 0-20%
    default:
      return 0;
  }
};

/**
 * Initialize services with random status
 */
export const initializeServices = (): Service[] => {
  return SERVICE_DEFINITIONS.map(def => {
    const status = generateRandomStatus();
    return {
      ...def,
      status,
      responseTime: generateResponseTime(status),
      uptime: calculateUptime(status),
      lastChecked: Date.now(),
    };
  });
};

/**
 * Update service status (simulates real-time updates)
 */
export const updateServiceStatus = (service: Service): Service => {
  // Occasionally change status (10% chance)
  const shouldChangeStatus = Math.random() < 0.1;
  let newStatus = service.status;

  if (shouldChangeStatus) {
    newStatus = generateRandomStatus();
  }

  // Small random variation in response time even if status stays same
  const baseResponseTime = generateResponseTime(newStatus);
  const variation = newStatus === service.status 
    ? Math.floor(Math.random() * 20) - 10 // ±10ms variation
    : 0;
  
  const responseTime = Math.max(0, baseResponseTime + variation);
  const uptime = calculateUptime(newStatus);

  return {
    ...service,
    status: newStatus,
    responseTime,
    uptime,
    lastChecked: Date.now(),
  };
};

/**
 * Generate status history for a service
 */
export const generateStatusHistory = (service: Service, hours: number = 24): StatusHistory[] => {
  const history: StatusHistory[] = [];
  const now = Date.now();
  const interval = (hours * 60 * 60 * 1000) / 24; // 24 data points

  for (let i = 23; i >= 0; i--) {
    const timestamp = now - (i * interval);
    const status = generateRandomStatus();
    const responseTime = generateResponseTime(status);

    history.push({
      timestamp,
      status,
      responseTime,
    });
  }

  return history;
};

/**
 * Generate uptime data points for charts
 */
export const generateUptimeData = (service: Service, days: number = 7) => {
  const data = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const status = generateRandomStatus();
    const uptime = calculateUptime(status);

    data.push({
      date: date.toISOString().split('T')[0],
      uptime: Math.round(uptime * 10) / 10,
      status,
    });
  }

  return data;
};

