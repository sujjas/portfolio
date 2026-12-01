"use client";

/**
 * Enterprise Uganda reel. One cursor:
 *   a  hovers Eastern on the impact map, then clicks Northern; the story list swaps
 *   b  clicks "Click here to celebrate"; confetti bursts and falls
 *   c  200,000+ entrepreneurs count up, on the yellow
 *   d  "BDS Center of Excellence." lights up letter by letter
 */
import { Count, Stage, Swap } from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import { UGANDA_REGIONS, UGANDA_VIEWBOX } from "@/components/site/case-studies/details/uganda-regions";
import { ReelFrame, REEL_H, REEL_W } from "./ReelFrame";
import "./enterprise-uganda.css";

type Region = keyof typeof UGANDA_REGIONS;
const STORIES: Partial<Record<Region, { title: string; people: [string, string][] }>> = {
  central: {
    title: "Central Uganda",
    people: [
      ["Barbara Ofwono Buyondo", "Victorious Education Services"],
      ["Jane Baine", "Sleek and Slender Wellness Centre"],
      ["Alex Niyonzima", "Dunwell Dry Cleaners"],
    ],
  },
  northern: {
    title: "Northern Uganda",
    people: [
      ["Thomas Oloya", "Oasis Island"],
      ["Richard Okema", "Pupwonya Growers Cooperative"],
      ["Christine Auma", "Evato Foods"],
    ],
  },
};

const CONFETTI = ["#F5C500", "#1B2670", "#FF4B4B", "#FFFFFF", "#4CAF50", "#FF9800"];
const PIECES = Array.from({ length: 40 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    x: Math.round((r(1) - 0.5) * 360),
    y: Math.round(60 + r(2) * 110),
    rot: Math.round((r(3) - 0.5) * 540),
    delay: Math.round(r(4) * 160),
    size: 5 + Math.round(r(5) * 4),
    round: r(6) > 0.5,
    color: CONFETTI[i % CONFETTI.length],
  };
});
const BDS = "BDS Center of Excellence.";

type S = { region: Region; party: boolean; gone: boolean; stat: boolean; lit: boolean };
const initial: S = { region: "central", party: false, gone: false, stat: false, lit: false };
const poster: S = { region: "northern", party: false, gone: false, stat: true, lit: true };

const script = async (a: Act<S>) => {
  await a.wait(1000);
  await a.move({ at: "region-eastern", x: 0.5, y: 0.45 });
  await a.wait(800);
  await a.move({ at: "region-northern", x: 0.45, y: 0.55 });
  await a.click({ at: "region-northern", x: 0.45, y: 0.55 });
  await a.set({ region: "northern" });
  await a.wait(1600);
  await a.move({ at: "celebrate", x: 0.5, y: 0.55 });
  await a.click({ at: "celebrate", x: 0.5, y: 0.55 });
  await a.set({ party: true });
  await a.wait(1700);
  await a.set({ gone: true });
  await a.move({ at: "rest", x: 0.88, y: 0.12 });
  await a.set({ stat: true });
  await a.wait(1100);
  await a.set({ lit: true });
  await a.wait(3000);
};

export function EnterpriseReel() {
  return (
    <Stage<S> width={REEL_W} height={REEL_H} initial={initial} poster={poster} play="once" script={script} cursor={{ at: { x: 340, y: 300 }, style: "large", idle: false }} className="rl-stage">
      {(s) => {
        const story = STORIES[s.region]!;
        return (
          <ReelFrame
            className="rl-eu"
            logo="/work/logos/enterprise-uganda.png"
            name="Enterprise Uganda"
            domain="enterprise.co.ug"
            tiles={[
              {
                area: "a",
                title: "Impact across Uganda.",
                children: (
                  <div className="eu-map">
                    <svg className="eu-map-svg" viewBox={UGANDA_VIEWBOX} aria-hidden>
                      {(Object.keys(UGANDA_REGIONS) as Region[]).map((r) => (
                        <path key={r} d={UGANDA_REGIONS[r]} data-target={`region-${r}`} data-cursor="pointer" data-active={s.region === r || undefined} />
                      ))}
                    </svg>
                    <div className="eu-stories">
                      <Swap id={s.region} className="eu-swap">
                        <span className="eu-stories-inner">
                          <span className="eu-stories-title">{story.title}</span>
                          {story.people.map(([name, biz], i) => (
                            <span key={name} className="eu-story">
                              <span className="eu-story-n">{String(i + 1).padStart(2, "0")}</span>
                              <span className="eu-story-text">
                                <span className="eu-story-name">{name}</span>
                                <span className="eu-story-biz">{biz}</span>
                              </span>
                            </span>
                          ))}
                        </span>
                      </Swap>
                    </div>
                  </div>
                ),
              },
              {
                area: "b",
                title: "Twenty-five years, counted.",
                children: (
                  <div className="eu-anniv">
                    <span className="eu-anniv-left">
                      <span className="eu-anniv-since">Since 2001 and still counting…</span>
                      <span className="eu-anniv-count">
                        {[
                          ["25", "Years"],
                          ["10", "Months"],
                          ["17", "Days"],
                        ].map(([n, l]) => (
                          <span key={l} className="eu-anniv-col">
                            <span className="eu-anniv-n">{n}</span>
                            <span className="eu-anniv-l">{l}</span>
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className="eu-celebrate" data-target="celebrate" data-cursor="pointer" data-on={s.party || undefined} data-gone={s.gone || undefined}>
                      Click here to celebrate
                      <span className="eu-confetti" aria-hidden>
                        {PIECES.map((p, i) => (
                          <span
                            key={i}
                            className="eu-piece"
                            style={
                              {
                                "--x": `${p.x}px`,
                                "--y": `${p.y + 90}px`,
                                "--rot": `${p.rot}deg`,
                                "--d": `${p.delay}ms`,
                              } as React.CSSProperties
                            }
                          >
                            <i style={{ width: p.size, height: p.size, background: p.color, borderRadius: p.round ? "50%" : "1px" }} />
                          </span>
                        ))}
                      </span>
                    </span>
                  </div>
                ),
              },
              {
                area: "c",
                tone: "brand",
                children: (
                  <div className="reel-stat" data-target="rest">
                    <span className="reel-stat-lead">Entrepreneurs trained</span>
                    <span className="reel-stat-number eu-big">
                      <Count value={s.stat ? 200000 : 0} duration={1100} />
                      <span className="reel-stat-unit">+</span>
                    </span>
                    <span className="reel-stat-label">across all four regions.</span>
                  </div>
                ),
              },
              {
                area: "d",
                tone: "alt",
                children: (
                  <div className="reel-statement">
                    <span className="reel-statement-big eu-letters" aria-label={BDS}>
                      {BDS.split("").map((ch, i) => (
                        <span key={i} aria-hidden data-lit={s.lit || undefined} style={{ transitionDelay: `${i * 28}ms` }}>
                          {ch}
                        </span>
                      ))}
                    </span>
                    <span className="reel-statement-small">Lit letter by letter as you scroll.</span>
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
