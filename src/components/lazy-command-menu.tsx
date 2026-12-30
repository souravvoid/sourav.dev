"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

const CommandMenu = dynamic(
  () => import("./command-menu").then((m) => m.CommandMenu),
  { ssr: false },
);

export function LazyCommandMenu() {
  // Preload the palette chunk during idle time so Cmd/Ctrl+K works
  // promptly, without blocking the initial bundle (bundle-preload).
  useEffect(() => {
    const preload = () => {
      void import("./command-menu");
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preload, { timeout: 300 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = window.setTimeout(preload, 300);
    return () => window.clearTimeout(timer);
  }, []);

  return <CommandMenu />;
}
