"use client";

/**
 * The component tiles: the site's own buttons moving through their hover and
 * press states, and a set of small icons animating. Pure functions of the
 * loop time; nothing changes on the 12 s seam.
 */
import { useLayoutEffect, useRef, useState } from "react";
import "./components.css";

export type ButtonSpec = {
  label: string;
  /** primary: filled accent; secondary: outlined; text: a link with an arrow */
  kind?: "primary" | "secondary" | "dark" | "text";
  arrow?: boolean;
};

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/**
 * A cursor visits each button in turn: travels in (0 to 0.45 s of its slot),
 * hovers, presses at 1.15 s, lets go, moves on. Same 2 s slot per button, so
 * three buttons repeat every 6 s and the 12 s seam is clean.
 */
export function ButtonStates({ t, buttons }: { t: number; buttons: ButtonSpec[] }) {
  const slot = 2000;
  const n = buttons.length;
  const tt = (t + 500) % (slot * n);
  const k = Math.floor(tt / slot);
  const c = tt % slot;
  const hover = c >= 380 && c < 1750;
  const press = c >= 1150 && c < 1330;
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const [pts, setPts] = useState<{ x: number; y: number }[]>([]);
  useLayoutEffect(() => {
    const measure = () =>
      setPts(
        refs.current.map((el) =>
          el ? { x: el.offsetLeft + Math.min(el.offsetWidth * 0.62, el.offsetWidth - 22), y: el.offsetTop + el.offsetHeight * 0.58 } : { x: 0, y: 0 }
        )
      );
    measure();
    document.fonts?.ready.then(measure);
  }, [buttons]);
  let cursor = null;
  if (pts.length === n) {
    const a = pts[(k - 1 + n) % n];
    const b = pts[k];
    const p = ease(Math.min(1, c / 450));
    const x = a.x + (b.x - a.x) * p;
    const y = a.y + (b.y - a.y) * p;
    cursor = (
      <span className="cp-cursor" data-press={press || undefined} style={{ transform: `translate(${x}px, ${y}px)` }} aria-hidden>
        <svg viewBox="0 0 24 24" width="30" height="30">
          <path d="M5 3l14 7.2-6.3 1.6L9.6 18z" fill="#111" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  return (
    <div className="cp-buttons">
      {buttons.map((b, i) => (
        <span
          key={b.label}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="cp-btn"
          data-kind={b.kind ?? "primary"}
          data-hover={(i === k && hover) || undefined}
          data-press={(i === k && press) || undefined}
        >
          <span className="cp-btn-label">{b.label}</span>
          {b.arrow || b.kind === "text" ? (
            <span className="cp-btn-arrow" aria-hidden>
              →
            </span>
          ) : null}
        </span>
      ))}
      {cursor}
    </div>
  );
}

export type IconSpec = {
  name: string;
  viewBox: string;
  mode: "stroke" | "fill";
  strokeWidth?: number;
  /** inner SVG elements, colours already set to currentColor */
  svg: string;
  anim: "nudge" | "flip" | "turn" | "pop" | "tilt" | "lift" | "spin" | "menu";
};

// each icon flips every 3 s, offset by 0.75 s, never on the seam
const iconOn = (t: number, i: number) => Math.floor((t + 1500 + i * 750) / 3000) % 2 === 1;
// a short press on the card each time its icon changes
const iconTap = (t: number, i: number) => (t + 1500 + i * 750) % 3000 < 190;

function Burger() {
  return (
    <span className="cp-burger">
      <i />
      <i />
      <i />
    </span>
  );
}

/** The site's own icons, each animating in the way that icon means. */
function SiteIcons({ t, icons }: { t: number; icons: IconSpec[] }) {
  return (
    <div className="cp-icons" data-count={Math.min(icons.length, 4)}>
      {icons.slice(0, 4).map((ic, i) => (
        <span
          key={ic.name + i}
          className={"cp-icon" + (i === (icons.length >= 4 ? 2 : 1) ? " cp-icon--accent" : "")}
          data-on={iconOn(t, i) || undefined}
          data-tap={iconTap(t, i) || undefined}
          data-anim={ic.anim}
          aria-hidden
        >
          {ic.anim === "menu" ? (
            <Burger />
          ) : (
            <svg
              className="cp-glyph"
              viewBox={ic.viewBox}
              width="30"
              height="30"
              fill={ic.mode === "fill" ? "currentColor" : "none"}
              stroke={ic.mode === "stroke" ? "currentColor" : "none"}
              strokeWidth={ic.mode === "stroke" ? (ic.strokeWidth ?? 2) : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
              dangerouslySetInnerHTML={{ __html: ic.svg }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

/** Four icons, each toggling on its own beat, staggered across the loop. */
export function IconDetails({ t, icons }: { t: number; icons?: IconSpec[] }) {
  if (icons && icons.length >= 2) return <SiteIcons t={t} icons={icons} />;
  const on = (i: number) => iconOn(t, i);
  return (
    <div className="cp-icons">
      <span className="cp-icon" data-on={on(0) || undefined} data-tap={iconTap(t, 0) || undefined} aria-hidden>
        <span className="cp-burger">
          <i />
          <i />
          <i />
        </span>
      </span>
      <span className="cp-icon" data-on={on(1) || undefined} data-tap={iconTap(t, 1) || undefined} aria-hidden>
        <svg className="cp-chevron" viewBox="0 0 24 24" width="30" height="30">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="cp-icon cp-icon--accent" data-on={on(2) || undefined} data-tap={iconTap(t, 2) || undefined} aria-hidden>
        <svg className="cp-arrow" viewBox="0 0 24 24" width="30" height="30">
          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="cp-icon" data-on={on(3) || undefined} data-tap={iconTap(t, 3) || undefined} aria-hidden>
        <svg className="cp-plus" viewBox="0 0 24 24" width="30" height="30">
          <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  );
}
