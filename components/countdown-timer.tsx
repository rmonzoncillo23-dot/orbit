"use client";

import { Clock3 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type CountdownTimerProps = {
  initialTime: string;
  compact?: boolean;
};

function parseTimeToSeconds(time: string) {
  const hoursMatch = time.match(/(\d+)h/);
  const minutesMatch = time.match(/(\d+)m/);
  const hours = hoursMatch ? Number(hoursMatch[1]) : 0;
  const minutes = minutesMatch ? Number(minutesMatch[1]) : 0;

  return hours * 3600 + minutes * 60;
}

function formatTime(seconds: number) {
  const safeSeconds = Math.max(0, seconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(hours).padStart(2, "0")}h ${String(minutes).padStart(
    2,
    "0",
  )}m ${String(remainingSeconds).padStart(2, "0")}s`;
}

export function CountdownTimer({ initialTime, compact = false }: CountdownTimerProps) {
  const initialSeconds = useMemo(() => parseTimeToSeconds(initialTime), [initialTime]);
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeconds((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span
      className={
        compact
          ? "inline-flex items-center gap-1.5 rounded-full bg-neon/10 px-2.5 py-1 font-bold text-neon shadow-[0_0_22px_rgba(57,255,136,0.14)]"
          : "mt-1 inline-flex items-center gap-1.5 rounded-lg border border-neon/20 bg-neon/10 px-2.5 py-1.5 text-sm font-black text-neon shadow-[0_0_22px_rgba(57,255,136,0.14)]"
      }
    >
      <Clock3 className="h-4 w-4 animate-pulse" />
      {formatTime(seconds)}
    </span>
  );
}
