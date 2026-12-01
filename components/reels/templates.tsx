"use client";

/**
 * Reusable interaction tiles for the site reels, filled with each site's own
 * strings and colours. All are pure functions of the loop time `t` and built
 * from transitions, and none changes state on the 12 s loop seam.
 */
import type { ReactNode } from "react";
import { Swap } from "@/components/stageshow/kit";
import "./templates.css";

const CYCLE = 6000;
const cyc = (t: number) => t % CYCLE;

/** A segmented choice, a set of chips and a button whose label follows them. */
export function Picker({
  t,
  segments,
  chips,
  label,
  segLabel,
  chipLabel,
}: {
  t: number;
  segments: [string, string];
  chips: string[];
  /** Button label for a segment index and chip index */
  label: (seg: number, chip: number) => string;
  segLabel: string;
  chipLabel: string;
}) {
  const c = cyc(t);
  const seg = c >= 1500 && c < 5400 ? 1 : 0;
  const chip = c >= 3000 && c < 5400 ? 2 : 1;
  return (
    <div className="tp-picker">
      <span className="tp-small">{segLabel}</span>
      <span className="tp-seg" style={{ "--v": seg } as React.CSSProperties}>
        <span className="tp-seg-thumb" />
        {segments.map((s, i) => (
          <span key={s} className="tp-seg-opt" data-on={seg === i || undefined}>
            {s}
          </span>
        ))}
      </span>
      <span className="tp-small">{chipLabel}</span>
      <span className="tp-chips">
        {chips.map((x, i) => (
          <span key={x} className="tp-chip" data-on={chip === i || undefined}>
            {x}
          </span>
        ))}
      </span>
      <span className="tp-cta">
        <Swap id={`${seg}-${chip}`}>{label(seg, chip)}</Swap>
      </span>
    </div>
  );
}

/** A fixed heading over one line that changes every `every` ms. */
export function RotatingLine({ t, heading, lines, every = 1500 }: { t: number; heading: ReactNode; lines: string[]; every?: number }) {
  const i = Math.floor((t + every / 2) / every) % lines.length;
  return (
    <div className="tp-rotate">
      <span className="tp-rotate-h">{heading}</span>
      <span className="tp-rotate-line">
        <Swap id={i}>{lines[i]}</Swap>
      </span>
    </div>
  );
}

/** One item open at a time, advancing with a progress stroke. */
export function Accordion({ t, items, every = 2000 }: { t: number; items: { title: string; meta?: string; body?: string }[]; every?: number }) {
  const n = items.length;
  const i = Math.floor((t + every / 2) / every) % n;
  const p = ((t + every / 2) % every) / every;
  return (
    <div className="tp-acc">
      {items.map((it, k) => (
        <span key={it.title} className="tp-acc-item" data-open={k === i || undefined}>
          <span className="tp-acc-head">
            <span className="tp-acc-title">{it.title}</span>
            {it.meta ? <span className="tp-acc-meta">{it.meta}</span> : null}
          </span>
          {it.body ? <span className="tp-acc-body">{it.body}</span> : null}
          <span className="tp-acc-bar" style={{ transform: `scaleX(${k === i ? p : 0})` }} />
        </span>
      ))}
    </div>
  );
}

/** Numbered rows; the hovered one slides and takes the accent, the rest fade. */
export function HoverList({ t, rows, every = 1500 }: { t: number; rows: string[]; every?: number }) {
  const i = Math.floor((t + every / 2) / every) % rows.length;
  return (
    <div className="tp-hlist">
      {rows.map((r, k) => (
        <span key={r} className="tp-hrow" data-on={k === i || undefined} data-dim={k !== i || undefined}>
          <span className="tp-hnum">{String(k + 1).padStart(2, "0")}</span>
          <span className="tp-htext">{r}</span>
        </span>
      ))}
    </div>
  );
}

/** A marquee that moves exactly one copy-width per loop, so it never seams. */
export function Marquee({ t, items, sep, width = 900 }: { t: number; items: string[]; sep: string; width?: number }) {
  const x = -((t / 12000) * width);
  const row = (
    <span className="tp-mq-copy" style={{ width }}>
      {items.map((it) => (
        <span key={it} className="tp-mq-item">
          {it}
          <span className="tp-mq-sep">{sep}</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="tp-mq">
      <span className="tp-mq-track" style={{ transform: `translate3d(${x}px, 0, 0)` }}>
        {row}
        {row}
      </span>
    </div>
  );
}

/** Panels side by side; the hovered one widens and shows its title. */
export function ExpandPanels({ t, panels, every = 1500 }: { t: number; panels: string[]; every?: number }) {
  const i = Math.floor((t + every / 2) / every) % panels.length;
  return (
    <div className="tp-panels">
      {panels.map((p, k) => (
        <span key={p} className="tp-panel" data-on={k === i || undefined}>
          <span className="tp-panel-n">{String(k + 1).padStart(2, "0")}</span>
          <span className="tp-panel-t">{p}</span>
        </span>
      ))}
    </div>
  );
}

/** A button whose fill grows from its arrow dot on hover. */
export function FillButton({ t, label, note }: { t: number; label: string; note?: string }) {
  const c = cyc(t);
  const on = c >= 1200 && c < 4200;
  return (
    <div className="tp-fillwrap">
      {note ? <span className="tp-small">{note}</span> : null}
      <span className="tp-fill" data-on={on || undefined}>
        <span className="tp-fill-bg" />
        <span className="tp-fill-label">{label}</span>
        <span className="tp-fill-dot">→</span>
      </span>
    </div>
  );
}

/** A nav whose hovered link draws an underline left to right. */
export function UnderlineNav({ t, links, cta }: { t: number; links: string[]; cta?: string }) {
  const i = Math.floor((t + 750) / 1500) % (links.length + 1);
  return (
    <div className="tp-unav">
      {links.map((l, k) => (
        <span key={l} className="tp-ulink" data-on={k === i || undefined}>
          {l}
        </span>
      ))}
      {cta ? <span className="tp-ucta">{cta}</span> : null}
    </div>
  );
}

/** A burger that opens a full-screen overlay with staggered items. */
export function OverlayMenu({ t, items, footer }: { t: number; items: string[]; footer?: ReactNode }) {
  const c = cyc(t);
  const open = c >= 700 && c < 4900;
  return (
    <div className="tp-ovl" data-open={open || undefined}>
      <span className="tp-ovl-bar">
        <span className="tp-ovl-burger" data-open={open || undefined}>
          <i />
          <i />
        </span>
      </span>
      <span className="tp-ovl-panel">
        {items.map((it, k) => (
          <span key={it} className="tp-ovl-item" style={{ "--i": k } as React.CSSProperties}>
            {it}
          </span>
        ))}
        {footer ? <span className="tp-ovl-foot">{footer}</span> : null}
      </span>
    </div>
  );
}

/** Two languages of one block, switching with a toggle. */
export function LangToggle({ t, langs, blocks }: { t: number; langs: [string, string]; blocks: [{ title: string; body: string }, { title: string; body: string }] }) {
  const c = cyc(t);
  const l = c >= 1500 && c < 4500 ? 1 : 0;
  const b = blocks[l];
  return (
    <div className="tp-lang">
      <span className="tp-seg tp-seg--small" style={{ "--v": l } as React.CSSProperties}>
        <span className="tp-seg-thumb" />
        {langs.map((x, i) => (
          <span key={x} className="tp-seg-opt" data-on={l === i || undefined}>
            {x}
          </span>
        ))}
      </span>
      <Swap id={l} className="tp-lang-swap">
        <span className="tp-lang-inner">
          <span className="tp-lang-title">{b.title}</span>
          <span className="tp-lang-body">{b.body}</span>
        </span>
      </Swap>
    </div>
  );
}

/** A chip tapped and a reply streaming in under it. */
export function ChatReply({ t, prompt, chips, reply }: { t: number; prompt: string; chips: string[]; reply: string }) {
  const c = cyc(t);
  const sent = c >= 1200 && c < 5400;
  const words = reply.split(" ");
  const shown = c < 1900 || !sent ? 0 : Math.min(words.length, Math.floor((c - 1900) / 110));
  return (
    <div className="tp-chat">
      <span className="tp-chat-prompt">{prompt}</span>
      {!sent ? (
        <span className="tp-chat-chips">
          {chips.map((x, i) => (
            <span key={x} className="tp-chat-chip" data-on={(i === 0 && c >= 700) || undefined}>
              {x}
            </span>
          ))}
        </span>
      ) : (
        <>
          <span className="tp-chat-me">{chips[0]}</span>
          <span className="tp-chat-reply">
            {words.map((w, i) => (
              <span key={i} data-on={i < shown || undefined}>
                {w}{" "}
              </span>
            ))}
          </span>
        </>
      )}
    </div>
  );
}

/** Numbers that count up and hold, reset off-screen at the seam. */
export function Counters({ t, items }: { t: number; items: { value: number; suffix?: string; label: string }[] }) {
  const c = t % 12000;
  const k = c < 600 ? 0 : Math.min(1, (c - 600) / 1600);
  const ease = 1 - Math.pow(1 - k, 3);
  const hold = c > 11000 ? Math.max(0, 1 - (c - 11000) / 900) : 1;
  return (
    <div className="tp-counters">
      {items.map((it) => (
        <span key={it.label} className="tp-counter">
          <span className="tp-counter-n">
            {Math.round(it.value * ease * hold).toLocaleString("en-US")}
            {it.suffix}
          </span>
          <span className="tp-counter-l">{it.label}</span>
        </span>
      ))}
    </div>
  );
}
