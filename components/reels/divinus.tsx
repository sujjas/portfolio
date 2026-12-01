"use client";

/**
 * Divinus reel. One cursor walks the grid:
 *   a  hovers down the divisions; the card follows and changes each time
 *   b  opens the staggered menu, then hovers About (the others fade)
 *   c  seven divisions count up, on the gold
 *   d  the line the hero leads with
 */
import { Count, Stage, Swap } from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import { ReelFrame, REEL_H, REEL_W } from "./ReelFrame";
import "./divinus.css";

const DIVISIONS = [
  { n: "01", tag: "Intelligence", name: "Divinus AI · Vision Africa", status: "Active", line: "Building and deploying African AI capability." },
  { n: "02", tag: "Strategy", name: "Divinus Advisory", status: "Active", line: "Where Strategy Meets Substance." },
  { n: "03", tag: "Community", name: "Divinus Exchange", status: "In Development", line: "The community platform of the group." },
  { n: "04", tag: "Products", name: "Divinus Labs", status: "Launching Q4 2026", line: "Built to be owned, not rented." },
];
const MENU = ["Home", "About", "Divisions", "Communities"];

type S = { hover: number; menu: boolean; menuHover: number; stat: boolean };
const initial: S = { hover: -1, menu: false, menuHover: -1, stat: false };
const poster: S = { hover: 1, menu: true, menuHover: 1, stat: true };

const script = async (a: Act<S>) => {
  await a.wait(900);
  for (const i of [0, 1, 2]) {
    await a.move({ at: `row-${i}`, x: 0.32, y: 0.5 });
    await a.set({ hover: i });
    await a.wait(1100);
  }
  await a.move({ at: "menu-toggle", x: 0.6, y: 0.55 });
  await a.click({ at: "menu-toggle", x: 0.6, y: 0.55 });
  await a.set({ hover: -1, menu: true });
  await a.wait(1100);
  await a.move({ at: "menu-1", x: 0.55, y: 0.5 });
  await a.set({ menuHover: 1 });
  await a.wait(900);
  await a.move({ at: "rest", x: 0.88, y: 0.12 });
  await a.set({ stat: true });
  await a.wait(3200);
};

export function DivinusReel() {
  return (
    <Stage<S> width={REEL_W} height={REEL_H} initial={initial} poster={poster} play="once" script={script} cursor={{ at: { x: 300, y: 250 }, style: "large", idle: false }} className="rl-stage">
      {(s, rect) => {
        const row = rect(`row-${Math.max(0, s.hover)}`);
        const d = DIVISIONS[Math.max(0, s.hover)];
        return (
          <ReelFrame
            className="rl-dv"
            logo="/work/logos/divinus.png"
            name="Divinus Investment Group"
            domain="divinus.io"
            tiles={[
              {
                area: "a",
                title: "Seven divisions, one list.",
                children: (
                  <div className="dv-rows">
                    {DIVISIONS.map((v, i) => (
                      <div key={v.n} className="dv-row" data-target={`row-${i}`} data-on={s.hover === i || undefined} data-dim={(s.hover >= 0 && s.hover !== i) || undefined}>
                        <span className="dv-row-n">
                          {v.n} / {v.tag}
                        </span>
                        <span className="dv-row-name">{v.name}</span>
                        <span className="dv-row-arrow" aria-hidden>
                          →
                        </span>
                      </div>
                    ))}
                    <div
                      className="dv-card"
                      data-on={s.hover >= 0 || undefined}
                      style={{ transform: `translate3d(0, ${row ? row.y - 150 : 0}px, 0) rotate(${s.hover % 2 ? 2.5 : -2}deg)` }}
                    >
                      <Swap id={s.hover} className="dv-card-swap">
                        <span className="dv-card-inner">
                          <span className="dv-card-tag">
                            {d.n} / {d.tag}
                          </span>
                          <span className="dv-card-name">{d.name}</span>
                          <span className="dv-card-line">{d.line}</span>
                          <span className="dv-card-status" data-active={d.status === "Active" || undefined}>
                            {d.status}
                          </span>
                        </span>
                      </Swap>
                    </div>
                  </div>
                ),
              },
              {
                area: "b",
                title: "A menu that staggers in.",
                children: (
                  <div className="dv-menu" data-on={s.menu || undefined}>
                    <div className="dv-menu-bar">
                      <span className="dv-menu-logo">Divinus Investment Group</span>
                      <span className="dv-menu-toggle" data-target="menu-toggle" data-cursor="pointer">
                        <Swap id={s.menu ? 1 : 0}>{s.menu ? "Close" : "Menu"}</Swap>
                        <span className="dv-plus" aria-hidden>
                          +
                        </span>
                      </span>
                    </div>
                    <span className="dv-menu-pre" aria-hidden />
                    <div className="dv-menu-panel">
                      {MENU.map((it, i) => (
                        <span
                          key={it}
                          className="dv-menu-item"
                          data-target={`menu-${i}`}
                          data-cursor="pointer"
                          data-current={it === "Divisions" || undefined}
                          data-dim={(s.menuHover >= 0 && s.menuHover !== i) || undefined}
                          style={{ "--i": i } as React.CSSProperties}
                        >
                          <span className="dv-menu-num">{String(i + 1).padStart(2, "0")}</span>
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                ),
              },
              {
                area: "c",
                tone: "brand",
                children: (
                  <div className="reel-stat" data-target="rest">
                    <span className="reel-stat-lead">One group,</span>
                    <span className="reel-stat-number">
                      <Count value={s.stat ? 7 : 0} duration={900} />
                      <span className="reel-stat-unit"> divisions</span>
                    </span>
                    <span className="reel-stat-label">from AI to philanthropy.</span>
                  </div>
                ),
              },
              {
                area: "d",
                children: (
                  <div className="reel-statement">
                    <span className="reel-statement-big">Global focus, African conviction.</span>
                    <span className="reel-statement-small">The hero&apos;s globe turns with the scroll.</span>
                  </div>
                ),
              },
            ]}
          />
        );
      }}
    </Stage>
  );
}
