/**
 * Service List component displaying all services
 */

import React, { useMemo } from 'react';
import { Service } from '../../types';
import { ServiceCard } from './ServiceCard';
import { Card } from '../ui/Card';

interface ServiceListProps {
  services: Service[];
  isLoading?: boolean;
  filterByCategory?: string;
}

export const ServiceList: React.FC<ServiceListProps> = ({
  services,
  isLoading = false,
  filterByCategory,
}) => {
  // Filter services by category if specified
  const filteredServices = useMemo(() => {
    if (!filterByCategory) return services;
    return services.filter(s => s.category === filterByCategory);
  }, [services, filterByCategory]);

  // Group services by category
  const servicesByCategory = useMemo(() => {
    const grouped: Record<string, Service[]> = {};
    filteredServices.forEach(service => {
      if (!grouped[service.category]) {
        grouped[service.category] = [];
      }
      grouped[service.category].push(service);
    });
    return grouped;
  }, [filteredServices]);

  if (isLoading) {
    return (
      <Card>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </Card>
    );
  }

  if (filteredServices.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No services found.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {Object.entries(servicesByCategory).map(([category, categoryServices]) => (
        <div key={category}>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

