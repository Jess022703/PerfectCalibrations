import * as React from 'react';

/**
 * ServiceCard — from perfect-calibrations@0.1.0.
 */
export interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  /** @default "compact" */
  variant?: "compact" | "detailed";
}

export declare const ServiceCard: React.ComponentType<ServiceCardProps>;
