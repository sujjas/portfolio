"use client";

/**
 * The 9:16 site reel: the real site first, one interaction second.
 *
 *   ┌ logo  Brand name ─────────────────┐
 *   │ a  desktop homepage, in a browser │  scrolls down, eases back up
 *   │ b  phone   │ c  the interaction   │  phone scrolls, half a loop apart
 *   │            │ d  a second interaction │
 *   └ domain ─────── Designed and built ┘
 *
 * Every tile moves at once off one clock (`useLoop`), and every motion is a
 * function of time within the loop, so frame 0 and the last frame match and
 * the video loops without a seam. The page images are full-page captures of
 * the live site (scripts/case-video/pagecap.mjs), kept in public/reels/ and
 * never committed.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Phone, Window } from "@/components/stageshow/kit";
import { ButtonStates, IconDetails } from "./components";
import { SITE_BUTTONS } from "./buttons";
import { SITE_ICONS } from "./site-icons";
import "./site-reel.css";
import "./buttons.css";

export const LOOP = 12000;

/** Milliseconds into the loop, from rAF + performance.now (the renderer's clock). */
export function useLoop(ms = LOOP) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      setT((performance.now() - start) % ms);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ms]);
  return t;
}

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** 0 → 1 over the first `down` of the loop, then back to 0, eased both ways. */
export function scrollProfile(t: number, down = 0.86) {
  const p = t / LOOP;
  return p < down ? ease(p / down) : 1 - ease((p - down) / (1 - down));
}

export type Capture = { src: string; width: number; height: number };

function Scroller({ cap, view, travel }: { cap: Capture; view: { w: number; h: number }; travel: number }) {
  // The capture's real height, once loaded (the prop is only a first guess)
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const ratio = natural ? natural.h / natural.w : cap.height / cap.width;
  const max = Math.max(0, view.w * ratio - view.h);
  return (
    <div className="sr-scroll" style={{ width: view.w, height: view.h }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cap.src}
        alt=""
        onLoad={(e) => setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
        style={{ width: view.w, transform: `translate3d(0, ${-max * travel}px, 0)` }}
      />
    </div>
  );
}

export function SiteReel({
  className,
  logo,
  name,
  domain,
  desktop,
  mobile,
  extra,
  extraTitle,
  detail,
  detailTitle,
  desktopReach = 1,
  credit = "Designed and built by Elijah Kasujja",
}: {
  className: string;
  logo?: string;
  name: string;
  domain: string;
  desktop: Capture;
  mobile: Capture;
  /** A second interaction, in the bottom-right tile. */
  extra: (t: number) => ReactNode;
  extraTitle: string;
  detail: (t: number) => ReactNode;
  detailTitle: string;
  /** How far down the homepage the desktop scroll reaches (0–1). */
  desktopReach?: number;
  credit?: string;
}) {
  const t = useLoop();
  const desk = scrollProfile(t) * desktopReach;
  const phone = scrollProfile((t + LOOP / 2) % LOOP);
  return (
    <div className={`sr ${className}`}>
      <header className="sr-head">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="sr-logo" src={logo} alt="" />
        ) : null}
        <span className="sr-name">{name}</span>
      </header>
      <div className="sr-grid">
        <section className="sr-tile sr-tile--a">
          <Window url={domain} urlShape="pill" className="sr-window">
            <Scroller cap={desktop} view={{ w: 386, h: 184 }} travel={desk} />
          </Window>
        </section>
        <section className="sr-tile sr-tile--b">
          <Phone width={176} frame="pro" className="sr-phone">
            <Scroller cap={mobile} view={{ w: 402, h: 874 }} travel={phone} />
          </Phone>
        </section>
        {SITE_BUTTONS[className] ? (
          <>
            <section className="sr-tile sr-tile--c">
              <span className="sr-label">Buttons</span>
              <ButtonStates t={t} buttons={SITE_BUTTONS[className]} />
            </section>
            <section className="sr-tile sr-tile--d">
              <span className="sr-label">Icons</span>
              <IconDetails t={t} icons={SITE_ICONS[className]} />
            </section>
          </>
        ) : (
          <>
            <section className="sr-tile sr-tile--c">
              <span className="sr-label">{detailTitle}</span>
              {detail(t)}
            </section>
            <section className="sr-tile sr-tile--d">
              <span className="sr-label">{extraTitle}</span>
              {extra(t)}
            </section>
          </>
        )}
      </div>
      <footer className="sr-foot">
        <span className="sr-domain">{domain}</span>
        <span>{credit}</span>
      </footer>
    </div>
  );
}
