/**
 * Type definitions for the System Status Monitor application
 */

// Service status types
export type ServiceStatus = 'online' | 'offline' | 'degraded';

// Service entity structure
export interface Service {
  id: string;
  name: string;
  description: string;
  status: ServiceStatus;
  responseTime: number; // in milliseconds
  uptime: number; // percentage (0-100)
  lastChecked: number; // timestamp
  category: string; // e.g., 'API', 'Database', 'Auth', etc.
  endpoint?: string; // Optional endpoint URL
}

// Status history entry for timeline
export interface StatusHistory {
  timestamp: number;
  status: ServiceStatus;
  responseTime: number;
}

// Service details with history
export interface ServiceDetails extends Service {
  history: StatusHistory[];
  uptimeHistory: UptimeDataPoint[];
}

// Uptime data point for charts
export interface UptimeDataPoint {
  date: string; // ISO date string
  uptime: number; // percentage
  status: ServiceStatus;
}

// System overview statistics
export interface SystemStats {
  totalServices: number;
  onlineServices: number;
  offlineServices: number;
  degradedServices: number;
  averageResponseTime: number;
  overallUptime: number; // percentage
}

// Theme mode
export type ThemeMode = 'light' | 'dark';

