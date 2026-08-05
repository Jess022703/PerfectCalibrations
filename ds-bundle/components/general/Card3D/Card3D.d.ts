import * as React from 'react';

/**
 * Card3D — from perfect-calibrations@0.1.0.
 */
export interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees. @default 9 */
  intensity?: number;
  /** Show a moving light glare on hover. @default true */
  glare?: boolean;
}

export declare const Card3D: React.ComponentType<Card3DProps>;
