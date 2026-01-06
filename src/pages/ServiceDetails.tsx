/**
 * Service Details Page - Detailed view of a single service
 */

import React from 'react';
import { useParams } from 'react-router-dom';
import { useServices } from '../hooks/useServices';
import { ServiceDetails as ServiceDetailsComponent } from '../components/services/ServiceDetails';
import { Card } from '../components/ui/Card';

export const ServiceDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getServiceById, loading } = useServices();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const service = id ? getServiceById(id) : undefined;

  if (!service) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Service not found.
          </p>
        </div>
      </Card>
    );
  }

  return <ServiceDetailsComponent service={service} />;
};

