/**
 * Animated Status Indicator component with pulse effect
 */

import React from 'react';
import { ServiceStatus } from '../../types';
import { getStatusColor } from '../../services/statistics';

interface StatusIndicatorProps {
  status: ServiceStatus;
  size?: 'sm' | 'md' | 'lg';
  showPulse?: boolean;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'md',
  showPulse = true,
}) => {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const pulseClasses = showPulse && status === 'online'
    ? 'animate-pulse'
    : '';

  return (
    <div className="relative flex items-center justify-center">
      <div
        className={`
          ${sizeClasses[size]} rounded-full ${getStatusColor(status)}
          ${pulseClasses}
        `}
      />
      {showPulse && status === 'online' && (
        <div
          className={`
            absolute ${sizeClasses[size]} rounded-full ${getStatusColor(status)}
            animate-ping opacity-75
          `}
        />
      )}
    </div>
  );
};

