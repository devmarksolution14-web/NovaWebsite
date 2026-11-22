"use client";

import { useEffect, useState } from "react";

/** Renders today's date, editorial-style (e.g. "Sunday, November 22, 2026"). */
export function LiveDate({ className }: { className?: string }) {
  const [label, setLabel] = useState("");

  useEffect(() => {
    setLabel(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    );
  }, []);

  // suppressHydrationWarning: date is intentionally client-only
  return (
    <span className={className} suppressHydrationWarning>
      {label || " "}
    </span>
  );
}
