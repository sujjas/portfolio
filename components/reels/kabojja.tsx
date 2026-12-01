"use client";

/**
 * Kabojja International School reel. One cursor:
 *   a  admissions: the progress runs on two steps, then Enroll Today is hovered
 *   b  the facility cards rise and pile up, as the site's pinned cards do
 *   c  850+ annual graduates count up
 *   d  one school, two curricula
 */
import { Poppins } from "next/font/google";
import { Bar, Check, Count, Stage } from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import { ReelFrame, REEL_H, REEL_W } from "./ReelFrame";
import "./kabojja.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--kb-sans" });

const STEPS = ["Start Your Application", "Submit Documents", "Schedule an Interview", "Attend the School Tour"];
const FACILITIES = ["Boarding Life", "Learning Support", "Sick Bay", "Auditorium"];

type S = { done: number; stack: boolean; stat: boolean };
const initial: S = { done: 1, stack: false, stat: false };
const poster: S = { done: 3, stack: true, stat: true };

const script = async (a: Act<S>) => {
  await a.wait(1100);
  await a.set({ done: 2 });
  await a.wait(1100);
  await a.set({ done: 3 });
  await a.wait(900);
  await a.move({ at: "enroll", x: 0.5, y: 0.55 });
  await a.wait(1000);
  await a.move({ at: "rest", x: 0.88, y: 0.12 });
  await a.set({ stack: true });
  await a.wait(1500);
  await a.set({ stat: true });
  await a.wait(3200);
};

export function KabojjaReel() {
  return (
    <Stage<S> width={REEL_W} height={REEL_H} initial={initial} poster={poster} play="once" script={script} cursor={{ at: { x: 330, y: 280 }, style: "large", idle: false }} className={`rl-stage ${poppins.variable}`}>
      {(s) => (
        <ReelFrame
          className="rl-kb"
          logo="/work/logos/kabojja.avif"
          name="Kabojja International School"
          domain="kabojjainternational.com"
          tiles={[
            {
              area: "a",
              title: "Admissions, one step at a time.",
              children: (
                <div className="kb-adm">
                  <div className="kb-adm-head">
                    <span className="kb-adm-title">Admissions</span>
                    <span className="kb-enroll" data-target="enroll" data-cursor="pointer">
                      Enroll Today
                    </span>
                  </div>
                  <ol className="kb-steps">
                    {STEPS.map((label, i) => (
                      <li key={label} className="kb-step" data-done={i < s.done || undefined} data-current={i === s.done || undefined}>
                        <span className="kb-step-mark">{i < s.done ? <Check on size={22} /> : <span className="kb-step-n">{i + 1}</span>}</span>
                        <span className="kb-step-label">{label}</span>
                      </li>
                    ))}
                  </ol>
                  <span className="kb-open">Admissions are open all year round.</span>
                  <span className="kb-fields">
                    {[
                      ["Student First Name", 70],
                      ["Choose a Year", 48],
                    ].map(([l, w]) => (
                      <span key={l as string} className="kb-field">
                        <span className="kb-field-l">{l}</span>
                        <span className="kb-field-box">
                          <Bar w={w as number} h={5} tone={2} />
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
              ),
            },
            {
              area: "b",
              title: "Facilities that stack.",
              children: (
                <div className="kb-stack" data-on={s.stack || undefined}>
                  {FACILITIES.map((f, i) => (
                    <span key={f} className="kb-fac" style={{ "--i": i } as React.CSSProperties}>
                      {f}
                    </span>
                  ))}
                </div>
              ),
            },
            {
              area: "c",
              tone: "brand",
              children: (
                <div className="reel-stat" data-target="rest">
                  <span className="reel-stat-lead">Annual graduates</span>
                  <span className="reel-stat-number">
                    <Count value={s.stat ? 850 : 0} duration={1000} />
                    <span className="reel-stat-unit kb-plus">+</span>
                  </span>
                  <span className="reel-stat-label">98.3% average pass rate at Cambridge A Level.</span>
                </div>
              ),
            },
            {
              area: "d",
              tone: "alt",
              children: (
                <div className="reel-statement">
                  <span className="reel-statement-big">One school, two curricula.</span>
                  <span className="reel-statement-small">IB and Cambridge, each with its own route through the site.</span>
                </div>
              ),
            },
          ]}
        />
      )}
    </Stage>
  );
}
