"use client";
import { useState, useEffect } from "react";
import { serverTimezone } from "@/constants";

export function useTimeZone() {
  const [zone, setZone] = useState<string>(serverTimezone());

  useEffect(() => {
    // Sync the timezone with the client side
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setZone(Intl.DateTimeFormat().resolvedOptions().timeZone);

    // Update time zone info every minute to catch DST changes
    const interval = setInterval(() => {
      setZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  return zone;
}
