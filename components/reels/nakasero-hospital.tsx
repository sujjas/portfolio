"use client";

/**
 * Nakasero Hospital reel (the prototype's own strings and colours). One cursor:
 *   a  areas of care: clicks Surgical services; the tab slides and the panel swaps
 *   b  the "How can we help you today?" helper; Find now presses
 *   c  200+ consultants count up
 *   d  the booking card: picks a free slot, then Continue
 */
import { Count, Stage, Swap } from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import { ReelFrame, REEL_H, REEL_W } from "./ReelFrame";
import "./nakasero-hospital.css";

const TABS = [
  ["Medical specialities", "30+ disciplines · 200+ consultants"],
  ["Surgical services", "Open, laparoscopic & robotic"],
  ["Diagnostics", "Imaging, lab & screening"],
  ["Critical care", "ICU, HDU & emergency"],
];
const PANELS = [
  { title: "See the right specialist, the first time.", chips: ["Cardiology & vascular", "Neurology", "Endocrinology", "Oncology"] },
  { title: "Surgical care, planned and carried out with precision.", chips: ["Minimally invasive", "Day surgery", "Orthopaedic", "General surgery"] },
];
const SLOTS: [string, string[]][] = [
  ["Tue", ["8:00 AM", "9:30 AM", "Booked"]],
  ["Wed", ["Booked", "Booked", "10:00 AM"]],
  ["Thu", ["7:30 AM", "Booked", "11:45 AM"]],
];

type S = { tab: number; find: boolean; stat: boolean; slot: string | null };
const initial: S = { tab: 0, find: false, stat: false, slot: null };
const poster: S = { tab: 1, find: true, stat: true, slot: "Wed-10:00 AM" };

const script = async (a: Act<S>) => {
  await a.wait(1000);
  await a.move({ at: "tab-1", x: 0.5, y: 0.5 });
  await a.click({ at: "tab-1", x: 0.5, y: 0.5 });
  await a.set({ tab: 1 });
  await a.wait(1600);
  await a.move({ at: "find", x: 0.4, y: 0.55 });
  await a.click({ at: "find", x: 0.4, y: 0.55 });
  await a.set({ find: true });
  await a.wait(700);
  await a.move({ at: "slot-Wed-10:00 AM", x: 0.5, y: 0.55 });
  await a.click({ at: "slot-Wed-10:00 AM", x: 0.5, y: 0.55 });
  await a.set({ slot: "Wed-10:00 AM", stat: true });
  await a.wait(1100);
  await a.move({ at: "continue", x: 0.5, y: 0.55 });
  await a.wait(2800);
};

export function NakaseroReel() {
  return (
    <Stage<S> width={REEL_W} height={REEL_H} initial={initial} poster={poster} play="once" script={script} cursor={{ at: { x: 330, y: 250 }, style: "large", idle: false }} className="rl-stage">
      {(s) => {
        const p = PANELS[s.tab];
        return (
          <ReelFrame
            className="rl-nh"
            logo="/work/logos/nakasero-hospital.png"
            name="Nakasero Hospital"
            domain="nakaserohospital.com"
            tiles={[
              {
                area: "a",
                title: "Explore our areas of care.",
                children: (
                  <div className="nh-care">
                    <div className="nh-tabs" style={{ "--t": s.tab } as React.CSSProperties}>
                      <span className="nh-tab-thumb" aria-hidden />
                      {TABS.map(([t, sub], i) => (
                        <span key={t} className="nh-tab" data-target={`tab-${i}`} data-cursor="pointer" data-on={s.tab === i || undefined}>
                          <span className="nh-tab-t">{t}</span>
                          <span className="nh-tab-s">{sub}</span>
                        </span>
                      ))}
                    </div>
                    <div className="nh-panel">
                      <Swap id={s.tab} className="nh-swap">
                        <span className="nh-panel-inner">
                          <span className="nh-panel-title">{p.title}</span>
                          <span className="nh-chips">
                            {p.chips.map((c) => (
                              <span key={c} className="nh-chip">
                                {c}
                              </span>
                            ))}
                          </span>
                        </span>
                      </Swap>
                    </div>
                  </div>
                ),
              },
              {
                area: "b",
                title: "One question routes everyone.",
                children: (
                  <div className="nh-helper">
                    <span className="nh-helper-q">How can we help you today?</span>
                    <span className="nh-helper-fields">
                      <span className="nh-field">
                        <span className="nh-field-l">I am a</span>
                        <span className="nh-field-v">Doctor ▾</span>
                      </span>
                      <span className="nh-field">
                        <span className="nh-field-l">Who needs to</span>
                        <span className="nh-field-v">Make a referral ▾</span>
                      </span>
                      <span className="nh-find" data-target="find" data-cursor="pointer" data-on={s.find || undefined}>
                        Find now →
                      </span>
                    </span>
                  </div>
                ),
              },
              {
                area: "c",
                tone: "brand",
                children: (
                  <div className="reel-stat">
                    <span className="reel-stat-lead">Specialist-led, across 30+ disciplines</span>
                    <span className="reel-stat-number">
                      <Count value={s.stat ? 200 : 0} duration={1000} />
                      <span className="reel-stat-unit">+</span>
                    </span>
                    <span className="reel-stat-label">consultants on one site.</span>
                  </div>
                ),
              },
              {
                area: "d",
                title: "Book a Visit",
                children: (
                  <div className="nh-book">
                    <span className="nh-book-dr">Dr. Sarah Namutebi</span>
                    <span className="nh-book-grid">
                      {SLOTS.map(([day, times]) => (
                        <span key={day} className="nh-book-col">
                          <span className="nh-book-day">{day}</span>
                          {times.map((t, i) => {
                            const id = `${day}-${t}`;
                            return (
                              <span
                                key={i}
                                className="nh-slot"
                                data-booked={t === "Booked" || undefined}
                                data-on={s.slot === id || undefined}
                                data-target={t === "Booked" ? undefined : `slot-${id}`}
                                data-cursor={t === "Booked" ? undefined : "pointer"}
                              >
                                {t}
                              </span>
                            );
                          })}
                        </span>
                      ))}
                    </span>
                    <span className="nh-continue" data-target="continue" data-cursor="pointer" data-on={!!s.slot || undefined}>
                      Continue
                    </span>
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
