"use client";

import { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function Marquee({ children, className = "" }: MarqueeProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex animate-marquee">
        <div className="flex shrink-0 gap-8 pr-8">{children}</div>
        <div className="flex shrink-0 gap-8 pr-8">{children}</div>
      </div>
    </div>
  );
}
