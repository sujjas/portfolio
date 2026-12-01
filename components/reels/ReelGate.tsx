"use client";

/**
 * Holds a reel back until the renderer starts it, so frame 0 is the reel's
 * first frame with fonts and images already loaded. In a normal browser tab
 * (no renderer) it starts on its own after a short delay.
 */
import { useEffect, useState } from "react";
import { Reel } from "./index";

declare global {
  interface Window {
    __reelStart?: () => void;
    __reelRenderer?: boolean;
  }
}

export function ReelGate({ slug }: { slug: string }) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    window.__reelStart = () => setGo(true);
    if (window.__reelRenderer) return;
    const t = window.setTimeout(() => setGo(true), 600);
    return () => clearTimeout(t);
  }, []);
  return go ? <Reel slug={slug} /> : <div data-reel-waiting />;
}
