/**
 * Reusable Badge component for status indicators
 */

import React from 'react';
import { getStatusBadgeColor } from '../../services/statistics';

interface BadgeProps {
  status: string;
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  status,
  children,
  className = '',
}) => {
  return (
    <span
      className={`
        px-2 py-1 rounded-full text-xs font-medium
        ${getStatusBadgeColor(status)}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

