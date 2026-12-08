"use client";

import { useEffect, useState } from "react";

// Set once the first page has hydrated. Module state lives only in the browser bundle's lifetime;
// on the server effects never run, so prerendered HTML always starts without the fade.
let hydrated = false;

// Re-mounts on every route change, so each page fades in. Skipped on the first load: a whole-page
// fade from opacity 0 holds back the hero's first paint (LCP) for no benefit to someone just arriving.
export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);
  return <div className={animate ? "page-in" : undefined}>{children}</div>;
}
