/**
 * Custom hook for managing services with auto-refresh
 * Simulates real-time updates using interval-based polling
 */

import { useState, useEffect, useCallback } from 'react';
import { Service } from '../types';
import { initializeServices, updateServiceStatus } from '../services/mockData';

const REFRESH_INTERVAL = 3000; // Update every 3 seconds

export const useServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<number>(Date.now());

  /**
   * Initialize services on mount
   */
  useEffect(() => {
    try {
      const initialServices = initializeServices();
      setServices(initialServices);
      setError(null);
    } catch (err) {
      setError('Failed to load services');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Auto-refresh service status
   */
  useEffect(() => {
    if (loading || services.length === 0) return;

    const intervalId = setInterval(() => {
      try {
        setServices(prevServices =>
          prevServices.map(service => updateServiceStatus(service))
        );
        setLastUpdate(Date.now());
        setError(null);
      } catch (err) {
        setError('Failed to update service status');
        console.error(err);
      }
    }, REFRESH_INTERVAL);

    return () => clearInterval(intervalId);
  }, [loading, services.length]);

  /**
   * Manually refresh all services
   */
  const refreshServices = useCallback(() => {
    try {
      setServices(prevServices =>
        prevServices.map(service => updateServiceStatus(service))
      );
      setLastUpdate(Date.now());
      setError(null);
    } catch (err) {
      setError('Failed to refresh services');
      console.error(err);
    }
  }, []);

  /**
   * Get service by ID
   */
  const getServiceById = useCallback(
    (id: string): Service | undefined => {
      return services.find(s => s.id === id);
    },
    [services]
  );

  /**
   * Get services by category
   */
  const getServicesByCategory = useCallback(
    (category: string): Service[] => {
      return services.filter(s => s.category === category);
    },
    [services]
  );

  return {
    services,
    loading,
    error,
    lastUpdate,
    refreshServices,
    getServiceById,
    getServicesByCategory,
  };
};

