"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import { ReactNode } from "react";

type AnimateFrom = "bottom" | "left" | "right" | "scale" | "fade";

interface AnimateOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: AnimateFrom;
  duration?: number;
}

const variants: Record<AnimateFrom, Variants> = {
  bottom: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

export default function AnimateOnScroll({
  children,
  delay = 0,
  className,
  from = "bottom",
  duration = 0.65,
}: AnimateOnScrollProps) {
  const v = variants[from];
  return (
    // reducedMotion="user": no movement for visitors who ask their device for less motion
    <MotionConfig reducedMotion="user">
      <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={v}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
    </MotionConfig>
  );
}
