import * as React from 'react';

/**
 * AnimateOnScroll — from perfect-calibrations@0.1.0.
 */
export interface AnimateOnScrollProps {
  children: React.ReactNode;
  /** Seconds. @default 0 */
  delay?: number;
  className?: string;
  /** @default "bottom" */
  from?: "bottom" | "left" | "right" | "scale" | "fade";
  /** Seconds. @default 0.65 */
  duration?: number;
}

export declare const AnimateOnScroll: React.ComponentType<AnimateOnScrollProps>;
