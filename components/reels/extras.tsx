"use client";

/**
 * Second interactions for the site reels' bottom-right tile. Each one is a
 * real piece of the site's UI, driven by the reel's loop clock, built from
 * transitions only (they step cleanly under the frame-exact renderer).
 * Every one runs a 6 s cycle, twice a loop: opens, the hover walks the
 * items, it closes.
 */
import type { ReactNode } from "react";
import { Swap } from "@/components/stageshow/kit";
import "./extras.css";

export const CYCLE = 6000;

/** Open between 0.6 s and 4.9 s of each cycle; the hover walks after it settles. */
function phase(t: number, items: number) {
  const c = t % CYCLE;
  const open = c >= 600 && c < 4900;
  const step = Math.floor((c - 1500) / 750);
  const hover = open && c >= 1500 && step < items ? step : -1;
  return { open, hover };
}

export function Dropdown({
  t,
  className,
  bar,
  items,
  start = 0,
}: {
  t: number;
  className: string;
  bar: (open: boolean) => ReactNode;
  items: (string | { label: string; sub: string })[];
  /** Index the hover starts from (so it lands on the item the reel cares about). */
  start?: number;
}) {
  const { open, hover } = phase(t, Math.min(4, items.length - start));
  const h = hover < 0 ? -1 : hover + start;
  return (
    <div className={`xm ${className}`} data-open={open || undefined}>
      <span className="xm-bar">{bar(open)}</span>
      <span className="xm-panel">
        {items.map((it, i) => {
          const label = typeof it === "string" ? it : it.label;
          return (
            <span key={label} className="xm-item" data-sub={typeof it === "string" ? undefined : ""} data-hover={h === i || undefined} style={{ "--i": i } as React.CSSProperties}>
              {typeof it === "string" ? (
                label
              ) : (
                <span className="xm-item-two">
                  <span>{label}</span>
                  <span className="xm-item-sub">{it.sub}</span>
                </span>
              )}
              <span className="xm-arrow" aria-hidden>
                →
              </span>
            </span>
          );
        })}
      </span>
    </div>
  );
}

/** Three lines that become an X. */
export function Burger({ open }: { open: boolean }) {
  return (
    <span className="xm-burger" data-open={open || undefined} aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

/* ---------------- Divinus: the staggered menu ---------------- */

const DV_ITEMS = ["Home", "About", "Divisions", "Communities"];

export function StaggerMenu({ t }: { t: number }) {
  const c = t % CYCLE;
  const open = c >= 600 && c < 4900;
  const hover = open && c >= 2000 ? (c < 3300 ? 1 : 2) : -1;
  return (
    <div className="xs" data-open={open || undefined}>
      <span className="xs-bar">
        <Swap id={open ? 1 : 0}>{open ? "Close" : "Menu"}</Swap>
        <span className="xs-plus" aria-hidden>
          +
        </span>
      </span>
      <span className="xs-pre" aria-hidden />
      <span className="xs-panel">
        {DV_ITEMS.map((it, i) => (
          <span
            key={it}
            className="xs-item"
            data-current={it === "Divisions" || undefined}
            data-dim={(hover >= 0 && hover !== i) || undefined}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="xs-num">{String(i + 1).padStart(2, "0")}</span>
            {it}
          </span>
        ))}
      </span>
    </div>
  );
}

/* ---------------- Enterprise Uganda: celebrate ---------------- */

const CONFETTI = ["#F5C500", "#1B2670", "#FF4B4B", "#FFFFFF", "#4CAF50", "#FF9800"];
const PIECES = Array.from({ length: 30 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    x: Math.round((r(1) - 0.5) * 190),
    y: Math.round(120 + r(2) * 80),
    rot: Math.round((r(3) - 0.5) * 540),
    delay: Math.round(r(4) * 140),
    size: 4 + Math.round(r(5) * 3),
    round: r(6) > 0.5,
    color: CONFETTI[i % CONFETTI.length],
  };
});

export function Celebrate({ t }: { t: number }) {
  const c = t % CYCLE;
  const party = c >= 1500 && c < 4300;
  const gone = c >= 3500;
  return (
    <div className="xc">
      <span className="xc-since">Since 2001 and still counting…</span>
      <span className="xc-count">
        {[
          ["25", "Years"],
          ["10", "Months"],
          ["17", "Days"],
        ].map(([n, l]) => (
          <span key={l} className="xc-col">
            <span className="xc-n">{n}</span>
            <span className="xc-l">{l}</span>
          </span>
        ))}
      </span>
      <span className="xc-btn" data-hover={(c >= 900 && c < 1700) || undefined} data-on={party || undefined} data-gone={gone || undefined}>
        Click here to celebrate
        <span className="xc-confetti" aria-hidden>
          {PIECES.map((p, i) => (
            <span key={i} className="xc-piece" style={{ "--x": `${p.x}px`, "--y": `${p.y}px`, "--rot": `${p.rot}deg`, "--d": `${p.delay}ms` } as React.CSSProperties}>
              <i style={{ width: p.size, height: p.size, background: p.color, borderRadius: p.round ? "50%" : "1px" }} />
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}
