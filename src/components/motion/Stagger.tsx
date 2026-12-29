"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const StaggerDelayContext = React.createContext<number>(0);

export interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerChildren?: number;
  delayChildren?: number;
}

export function Stagger({
  children,
  className,
  staggerChildren = 0.06,
  delayChildren = 0.02,
}: StaggerProps) {
  return (
    <div className={cn(className)}>
      {React.Children.map(children, (child, idx) => {
        const delay = delayChildren + (idx % 4) * staggerChildren;
        return (
          <StaggerDelayContext.Provider value={delay}>
            {child}
          </StaggerDelayContext.Provider>
        );
      })}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const staggerDelay = React.useContext(StaggerDelayContext);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -28px 0px" }}
      transition={{
        duration: 0.52,
        delay: prefersReducedMotion ? 0 : staggerDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
