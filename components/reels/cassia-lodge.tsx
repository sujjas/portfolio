"use client";

/**
 * Cassia Lodge reel. One cursor:
 *   a  picks Double (the segment slides, the rate changes), then picks the
 *      12th; the stay stretches to three nights and the total rolls
 *   b  the back office: Confirm presses, the guest is emailed
 *   c  28 rooms count up, on the maroon
 *   d  "Checked twice."
 */
import { Barlow, Playfair_Display } from "next/font/google";
import { Avatar, Count, Segmented, Stage, States } from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import { ReelFrame, REEL_H, REEL_W } from "./ReelFrame";
import "./cassia-lodge.css";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--cl-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500"], variable: "--cl-serif" });

const ROOMS = [
  ["Single", 140],
  ["Double", 160],
  ["Twin", 160],
  ["Triple", 180],
] as const;
const DAYS = Array.from({ length: 14 }, (_, i) => i + 1);
const FULL = new Set([5, 6]);
const IN = 9;

type S = { room: number; out: number; confirmed: boolean; stat: boolean };
const initial: S = { room: 0, out: 10, confirmed: false, stat: false };
const poster: S = { room: 1, out: 12, confirmed: true, stat: true };

const script = async (a: Act<S>) => {
  await a.wait(1000);
  await a.move({ at: "room-1", x: 0.5, y: 0.55 });
  await a.click({ at: "room-1", x: 0.5, y: 0.55 });
  await a.set({ room: 1 });
  await a.wait(900);
  await a.move({ at: "day-12", x: 0.5, y: 0.55 });
  await a.click({ at: "day-12", x: 0.5, y: 0.55 });
  await a.set({ out: 12 });
  await a.wait(1300);
  await a.move({ at: "request", x: 0.5, y: 0.55 });
  await a.wait(900);
  await a.move({ at: "confirm", x: 0.5, y: 0.55 });
  await a.click({ at: "confirm", x: 0.5, y: 0.55 });
  await a.set({ confirmed: true });
  await a.wait(1100);
  await a.move({ at: "rest", x: 0.88, y: 0.12 });
  await a.set({ stat: true });
  await a.wait(3000);
};

export function CassiaReel() {
  return (
    <Stage<S> width={REEL_W} height={REEL_H} initial={initial} poster={poster} play="once" script={script} cursor={{ at: { x: 360, y: 300 }, style: "large", idle: false }} className={`rl-stage ${barlow.variable} ${playfair.variable}`}>
      {(s) => {
        const nights = s.out - IN;
        const rate = ROOMS[s.room][1];
        return (
          <ReelFrame
            className="rl-cl"
            logo="/work/logos/cassia-lodge.png"
            name="Cassia Lodge"
            domain="cassialodge.com"
            tiles={[
              {
                area: "a",
                title: "Booking, without the back-and-forth.",
                children: (
                  <div className="cl-book">
                    <div className="cl-book-head">
                      <span className="cl-book-title">Book a room</span>
                    </div>
                    <Segmented
                      className="cl-seg"
                      items={ROOMS.map(([r]) => r)}
                      value={s.room}
                      targets={ROOMS.map((_, i) => `room-${i}`)}
                      cursor="pointer"
                    />
                    <div className="cl-body">
                      <span className="cl-cal">
                        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                          <span key={i} className="cl-dow">
                            {d}
                          </span>
                        ))}
                        {DAYS.map((d) => (
                          <span
                            key={d}
                            className="cl-day"
                            data-target={`day-${d}`}
                            data-cursor={FULL.has(d) ? undefined : "pointer"}
                            data-full={FULL.has(d) || undefined}
                            data-band={(d >= IN && d <= s.out) || undefined}
                            data-band-start={d === IN || undefined}
                            data-band-end={d === s.out || undefined}
                            data-cap={d === IN || d === s.out || undefined}
                          >
                            <span className="cl-day-n">{d}</span>
                          </span>
                        ))}
                      </span>
                      <span className="cl-sum">
                        <span className="cl-sum-line">
                          {ROOMS[s.room][0]} · <Count value={nights} duration={500} /> {nights === 1 ? "night" : "nights"}
                        </span>
                        <span className="cl-sum-label">Estimated total</span>
                        <span className="cl-sum-total">
                          <span className="cl-sum-cur">$</span>
                          <Count value={nights * rate} duration={800} />
                        </span>
                        <span className="cl-btn cl-btn--primary" data-target="request" data-cursor="pointer">
                          Request booking
                        </span>
                      </span>
                    </div>
                  </div>
                ),
              },
              {
                area: "b",
                title: "Confirmed in a click.",
                children: (
                  <div className="cl-req">
                    <Avatar name="Grace Nambi" size={34} tone="accent" />
                    <span className="cl-req-text">
                      <span className="cl-req-name">Grace Nambi</span>
                      <span className="cl-req-what">Double · 9–12 March</span>
                    </span>
                    <span className="cl-req-pill" data-on={s.confirmed || undefined}>
                      <States value={s.confirmed ? "done" : "wait"} align="end" states={{ wait: "Pending", done: "Confirmed" }} />
                    </span>
                    <span className="cl-req-actions">
                      <span className="cl-btn">Decline</span>
                      <span className="cl-btn cl-btn--primary" data-target="confirm" data-cursor="pointer" data-on={s.confirmed || undefined}>
                        <States value={s.confirmed ? "done" : "ask"} states={{ ask: "Confirm", done: "Guest emailed" }} />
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
                    <span className="reel-stat-lead">One live calendar for</span>
                    <span className="reel-stat-number">
                      <Count value={s.stat ? 28 : 0} duration={900} />
                      <span className="reel-stat-unit cl-unit"> rooms</span>
                    </span>
                    <span className="reel-stat-label">across four room types.</span>
                  </div>
                ),
              },
              {
                area: "d",
                children: (
                  <div className="reel-statement">
                    <span className="reel-statement-big">Checked twice.</span>
                    <span className="reel-statement-small">Every request is re-checked on the server, so an open page can&apos;t overbook.</span>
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
