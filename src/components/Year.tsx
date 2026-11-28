"use client";
import { useEffect, useState } from "react";

/** Current year, set in the browser like the original site (static pages never go stale). */
export function Year() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
