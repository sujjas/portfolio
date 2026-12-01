"use client";

/**
 * Cassia Lodge site reel: the live homepage on desktop and phone, the Rooms
 * page, and the booking calendar as the one interaction (a stay stretches
 * from one night to three, the total rolls, then it clears; twice a loop).
 */
import { Barlow, Playfair_Display } from "next/font/google";
import { Count } from "@/components/stageshow/kit";
import { SiteReel } from "./SiteReel";
import { Burger, Dropdown } from "./extras";
import "./cassia-site.css";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--cl-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500"], variable: "--cl-serif" });

const DAYS = Array.from({ length: 14 }, (_, i) => i + 1);
const FULL = new Set([5, 6]);
const IN = 9;

function Booking({ t }: { t: number }) {
  const c = t % 6000;
  const out = c >= 1200 && c < 4800 ? 12 : 10;
  const nights = out - IN;
  return (
    <div className="cs-book">
      <span className="cs-cal">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="cs-dow">
            {d}
          </span>
        ))}
        {DAYS.map((d) => (
          <span
            key={d}
            className="cs-day"
            data-full={FULL.has(d) || undefined}
            data-band={(d >= IN && d <= out) || undefined}
            data-start={d === IN || undefined}
            data-end={d === out || undefined}
            data-cap={d === IN || d === out || undefined}
          >
            <span>{d}</span>
          </span>
        ))}
      </span>
      <span className="cs-sum">
        <span className="cs-total">
          <span className="cs-cur">$</span>
          <Count value={nights * 160} duration={700} />
        </span>
        <span className="cs-nights">
          Double · {nights} {nights === 1 ? "night" : "nights"}
        </span>
      </span>
    </div>
  );
}

export function CassiaSiteReel() {
  return (
    <div className={`${barlow.variable} ${playfair.variable}`} style={{ position: "absolute", inset: 0 }}>
      <SiteReel
        className="sr-cassia"
        logo="/work/logos/cassia-lodge.png"
        name="Cassia Lodge"
        domain="cassialodge.com"
        desktop={{ src: "/reels/cassia-lodge/home-desktop.jpg", width: 1280, height: 6000 }}
        mobile={{ src: "/reels/cassia-lodge/home-mobile.jpg", width: 390, height: 9000 }}
        extraTitle="The menu"
        extra={(t) => (
          <Dropdown
            t={t}
            className="xm-cassia"
            items={["Home", "Rooms", "Services", "Gallery", "Contact"]}
            start={1}
            bar={(open) => (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/work/logos/cassia-lodge.png" alt="" style={{ height: 24, width: "auto" }} />
                <span className="xm-cassia-book">Book a room</span>
                <Burger open={open} />
              </>
            )}
          />
        )}
        detailTitle="Book a room"
        detail={(t) => <Booking t={t} />}
        desktopReach={0.7}
      />
    </div>
  );
}
