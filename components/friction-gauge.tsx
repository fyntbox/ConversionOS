"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface FrictionGaugeProps {
  score: number;
  className?: string;
  size?: number;
}

export function FrictionGauge({
  score,
  className,
  size = 180,
}: FrictionGaugeProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = mounted
    ? circumference - (score / 100) * circumference
    : circumference;

  const getColor = (s: number) => {
    if (s > 60) return "text-destructive";
    if (s > 30) return "text-orange-500";
    return "text-emerald-500";
  };

  const getBgColor = (s: number) => {
    if (s > 60) return "stroke-destructive/10";
    if (s > 30) return "stroke-orange-500/10";
    return "stroke-emerald-500/10";
  };

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 180 180"
        className="transform -rotate-90"
      >
        <circle
          cx="90"
          cy="90"
          r="80"
          strokeWidth="12"
          fill="transparent"
          className={cn("stroke-muted/30", getBgColor(score))}
        />
        <circle
          cx="90"
          cy="90"
          r="80"
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className={cn(
            "transition-all duration-1000 ease-out",
            getColor(score),
          )}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className={cn("text-4xl font-semibold", getColor(score))}>
          {score}
        </span>
        <span className="text-[13px] font-semibold text-muted-foreground mt-1">
          Friction
        </span>
      </div>
    </div>
  );
}
