"use client";

/**
 * Site reels for Kabojja, Nakasero Hospital, Divinus and Enterprise Uganda:
 * each site's live homepage (desktop and phone) and a second page, plus one
 * interaction drawn as live HTML, all on one 12 s loop (see SiteReel).
 */
import { Poppins } from "next/font/google";
import { Check, Swap } from "@/components/stageshow/kit";
import { UGANDA_REGIONS, UGANDA_VIEWBOX } from "@/components/site/case-studies/details/uganda-regions";
import { SiteReel } from "./SiteReel";
import { Celebrate, Dropdown, StaggerMenu } from "./extras";
import "./sites.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--kb-sans" });

const cap = (slug: string, file: string, width: number, height: number) => ({ src: `/reels/${slug}/${file}`, width, height });

/* ---------------- Kabojja: admissions steps ---------------- */

const STEPS = ["Start Your Application", "Submit Documents", "Schedule an Interview", "Attend the School Tour"];

function Admissions({ t }: { t: number }) {
  // Two passes a loop: 1, 2, 3, 4 steps done, then it clears
  const c = t % 6000;
  const done = c < 1200 ? 1 : c < 2400 ? 2 : c < 3600 ? 3 : c < 5200 ? 4 : 1;
  return (
    <div className="kb-mini">
      {STEPS.map((label, i) => (
        <span key={label} className="kb-mini-step" data-done={i < done || undefined}>
          <span className="kb-mini-mark">{i < done ? <Check on size={18} /> : <span>{i + 1}</span>}</span>
          <span className="kb-mini-label">{label}</span>
        </span>
      ))}
    </div>
  );
}

export function KabojjaSiteReel() {
  return (
    <div className={poppins.variable} style={{ position: "absolute", inset: 0 }}>
      <SiteReel
        className="sr-kabojja"
        logo="/work/logos/kabojja.avif"
        name="Kabojja International School"
        domain="kabojjainternational.com"
        desktop={cap("kabojja", "home-desktop.jpg", 1280, 6000)}
        mobile={cap("kabojja", "home-mobile.jpg", 390, 9000)}
        extraTitle="What We Do"
        extra={(t) => (
          <Dropdown
            t={t}
            className="xm-kabojja"
            items={["Academics", "Admissions", "Cambridge", "IB", "Early Years"]}
            bar={(open) => (
              <>
                <span className="xm-k-link">About</span>
                <span className="xm-k-link" data-on={open || undefined}>
                  What We Do ▾
                </span>
                <span className="xm-k-link">Student Life</span>
              </>
            )}
          />
        )}
        detailTitle="Admissions"
        detail={(t) => <Admissions t={t} />}
        desktopReach={0.6}
      />
    </div>
  );
}

/* ---------------- Nakasero: areas-of-care tabs ---------------- */

const TABS = ["Medical specialities", "Surgical services"];
const PANELS = [
  { title: "See the right specialist, the first time.", chips: ["Cardiology & vascular", "Neurology", "Oncology"] },
  { title: "Surgical care, planned and carried out with precision.", chips: ["Minimally invasive", "Day surgery", "Orthopaedic"] },
];

function CareTabs({ t }: { t: number }) {
  // switches at 1.5 s, 4.5 s, …, so nothing changes on the loop seam
  const tab = Math.floor((t + 1500) / 3000) % 2;
  const p = PANELS[tab];
  return (
    <div className="nh-mini">
      <span className="nh-mini-tabs" style={{ "--t": tab } as React.CSSProperties}>
        <span className="nh-mini-thumb" />
        {TABS.map((x, i) => (
          <span key={x} className="nh-mini-tab" data-on={tab === i || undefined}>
            {x}
          </span>
        ))}
      </span>
      <span className="nh-mini-panel">
        <Swap id={tab} className="nh-mini-swap">
          <span className="nh-mini-inner">
            <span className="nh-mini-title">{p.title}</span>
            {p.chips.map((c) => (
              <span key={c} className="nh-mini-chip">
                {c}
              </span>
            ))}
          </span>
        </Swap>
      </span>
    </div>
  );
}

export function NakaseroSiteReel() {
  return (
    <SiteReel
      className="sr-nakasero"
      logo="/work/logos/nakasero-hospital.png"
      name="Nakasero Hospital"
      domain="nakaserohospital.com"
      desktop={cap("nakasero-hospital", "home-desktop.jpg", 1440, 6000)}
      mobile={cap("nakasero-hospital", "home-mobile.jpg", 390, 9000)}
      extraTitle="Care centres"
      extra={(t) => (
        <Dropdown
          t={t}
          className="xm-nakasero"
          items={["General Clinic", "Heart & Vascular", "Surgical Care", "Women's Health", "Children's Health", "Mental Health"]}
          bar={() => (
            <>
              <span>Care centres ▾</span>
              <span className="xm-n-emergency">24/7 Emergency</span>
            </>
          )}
        />
      )}
      detailTitle="Areas of care"
      detail={(t) => <CareTabs t={t} />}
      desktopReach={0.6}
      credit="Designed by Elijah Kasujja"
    />
  );
}

/* ---------------- Divinus: the following card ---------------- */

const DIVISIONS = [
  { n: "01", tag: "Intelligence", name: "Divinus AI · Vision Africa", status: "Active" },
  { n: "02", tag: "Strategy", name: "Divinus Advisory", status: "Active" },
  { n: "03", tag: "Community", name: "Divinus Exchange", status: "In Development" },
  { n: "04", tag: "Products", name: "Divinus Labs", status: "Launching Q4 2026" },
];

function Divisions({ t }: { t: number }) {
  const i = Math.floor((t + 750) / 1500) % 4;
  const d = DIVISIONS[i];
  return (
    <div className="dv-mini">
      {DIVISIONS.map((v, k) => (
        <span key={v.n} className="dv-mini-row" data-on={k === i || undefined}>
          <span className="dv-mini-n">{v.n}</span>
          {v.tag}
        </span>
      ))}
      <span className="dv-mini-card" style={{ transform: `translate3d(0, ${i * 30}px, 0) rotate(${i % 2 ? 2.5 : -2}deg)` }}>
        <Swap id={i}>
          <span className="dv-mini-inner">
            <span className="dv-mini-name">{d.name}</span>
            <span className="dv-mini-status" data-active={d.status === "Active" || undefined}>
              {d.status}
            </span>
          </span>
        </Swap>
      </span>
    </div>
  );
}

export function DivinusSiteReel() {
  return (
    <SiteReel
      className="sr-divinus"
      logo="/work/logos/divinus.png"
      name="Divinus Investment Group"
      domain="divinus.io"
      desktop={cap("divinus", "home-desktop.jpg", 1280, 6000)}
      mobile={cap("divinus", "home-mobile.jpg", 390, 9000)}
      extraTitle="The menu"
      extra={(t) => <StaggerMenu t={t} />}
      detailTitle="Seven divisions"
      detail={(t) => <Divisions t={t} />}
      desktopReach={0.7}
    />
  );
}

/* ---------------- Enterprise Uganda: the impact map ---------------- */

type Region = keyof typeof UGANDA_REGIONS;
const ORDER: Region[] = ["central", "northern", "eastern", "western"];
const NAMES: Record<Region, [string, string]> = {
  central: ["Central Uganda", "Barbara Ofwono Buyondo"],
  northern: ["Northern Uganda", "Thomas Oloya"],
  eastern: ["Eastern Uganda", "Godfrey Ekayu"],
  western: ["Western Uganda", "Robert Matsiko"],
};

function ImpactMap({ t }: { t: number }) {
  const r = ORDER[Math.floor((t + 1500) / 3000) % 4];
  return (
    <div className="eu-mini">
      <svg className="eu-mini-map" viewBox={UGANDA_VIEWBOX} aria-hidden>
        {ORDER.map((k) => (
          <path key={k} d={UGANDA_REGIONS[k]} data-active={k === r || undefined} />
        ))}
      </svg>
      <span className="eu-mini-label">
        <Swap id={r}>
          <span className="eu-mini-text">
            <span className="eu-mini-region">{NAMES[r][0]}</span>
            <span className="eu-mini-person">{NAMES[r][1]}</span>
          </span>
        </Swap>
      </span>
    </div>
  );
}

export function EnterpriseSiteReel() {
  return (
    <SiteReel
      className="sr-enterprise"
      logo="/work/logos/enterprise-uganda.png"
      name="Enterprise Uganda"
      domain="enterprise.co.ug"
      desktop={cap("enterprise-uganda", "home-desktop.jpg", 1280, 6000)}
      mobile={cap("enterprise-uganda", "home-mobile.jpg", 390, 9000)}
      extraTitle="Twenty-five years"
      extra={(t) => <Celebrate t={t} />}
      detailTitle="Impact across Uganda"
      detail={(t) => <ImpactMap t={t} />}
      desktopReach={0.7}
    />
  );
}
