import * as React from 'react';

/**
 * Hero — from perfect-calibrations@0.1.0.
 */
export interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  /** @default "dark" */
  variant?: "dark" | "light";
  /** Optional MP4 shown behind the dark-variant hero, right-aligned with a navy gradient scrim. */
  presentationVideoSrc?: string;
}

export declare const Hero: React.ComponentType<HeroProps>;
