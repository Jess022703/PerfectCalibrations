import * as React from 'react';

/**
 * CountUp — from perfect-calibrations@0.1.0.
 */
export interface CountUpProps {
  /** e.g. "500+", "15+", "100%", "24h" */
  value: string;
  /** Seconds. @default 1.8 */
  duration?: number;
}

export declare const CountUp: React.ComponentType<CountUpProps>;
