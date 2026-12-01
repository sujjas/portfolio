"use client";

/**
 * Site reels for AMANI, UGEAFI, Gravitas, Watsemba Miriam, EverFree Uganda,
 * Nancy Kacungira, Myriam Sidibe and Zera. Live captures plus two real
 * interactions each, all on one 12 s loop (see SiteReel and templates).
 * Every string is the site's own.
 */
import {
  DM_Sans,
  Figtree,
  Fraunces,
  Geist,
  Instrument_Sans,
  Instrument_Serif,
  Inter,
  Mona_Sans,
  Mrs_Saint_Delafield,
  Newsreader,
  Source_Serif_4,
} from "next/font/google";
import { SiteReel } from "./SiteReel";
import { Dropdown } from "./extras";
import { Accordion, ExpandPanels, FillButton, HoverList, LangToggle, Marquee, OverlayMenu, Picker, RotatingLine } from "./templates";
import "./more.css";

const mona = Mona_Sans({ subsets: ["latin"], variable: "--f-mona" });
const inter = Inter({ subsets: ["latin"], variable: "--f-inter" });
const geist = Geist({ subsets: ["latin"], variable: "--f-geist" });
const figtree = Figtree({ subsets: ["latin"], variable: "--f-figtree" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--f-sserif" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--f-script" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-news" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dm" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-fraunces" });
const instSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--f-iserif" });
const instSans = Instrument_Sans({ subsets: ["latin"], variable: "--f-isans" });

const cap = (slug: string, file: string, width: number, height: number) => ({ src: `/reels/${slug}/${file}`, width, height });
const D = (slug: string, h = 6000) => cap(slug, "home-desktop.jpg", 1280, h);
const M = (slug: string, h = 9000) => cap(slug, "home-mobile.jpg", 390, h);
const Fonts = ({ v, children }: { v: string; children: React.ReactNode }) => (
  <div className={v} style={{ position: "absolute", inset: 0 }}>
    {children}
  </div>
);

/* ---------------- AMANI ---------------- */

function Neoresus({ t }: { t: number }) {
  // Factors switch on one by one; each scored factor adds 15% (the tool's own maths)
  const c = t % 6000;
  const on = [c >= 900 && c < 5300, c >= 1800 && c < 5300];
  const n = on.filter(Boolean).length;
  const p = n === 0 ? 4 : n * 15;
  const cat = p > 60 ? "High" : p > 25 ? "Moderate" : "Low";
  return (
    <div className="am-calc">
      {["Meconium staining", "Abnormal FHR"].map((f, i) => (
        <span key={f} className="am-field">
          <span className="am-field-l">{f}</span>
          <span className="am-select" data-on={on[i] || undefined}>
            {on[i] ? "Yes" : "No"}
          </span>
        </span>
      ))}
      <span className="am-result">
        <span className="am-pct">{p.toFixed(1)}%</span>
        <span className="am-badge" data-cat={cat}>
          {cat} risk
        </span>
      </span>
      <span className="am-bar">
        <span style={{ width: `${p}%` }} data-cat={cat} />
      </span>
    </div>
  );
}

function ProjectCards({ t }: { t: number }) {
  const titles = ["SSOSS Trial", "SoBiCOL-II Trial", "BabyGel Trial"];
  const i = Math.floor((t + 1000) / 2000) % 3;
  return (
    <div className="am-cards">
      {titles.map((x, k) => (
        <span key={x} className="am-card" data-on={k === i || undefined}>
          <span className="am-card-img" />
          <span className="am-card-t">{x}</span>
        </span>
      ))}
    </div>
  );
}

export function AmaniSiteReel() {
  return (
    <Fonts v={mona.variable}>
      <SiteReel
        className="sr-amani"
        logo="/reels/amani/logo.png"
        name="AMANI"
        domain="amanihealth.org"
        desktop={D("amani")}
        mobile={M("amani")}
        detailTitle="NEORESUS risk predictor"
        detail={(t) => <Neoresus t={t} />}
        extraTitle="Projects"
        extra={(t) => <ProjectCards t={t} />}
        desktopReach={0.75}
      />
    </Fonts>
  );
}

/* ---------------- UGEAFI ---------------- */

export function UgeafiSiteReel() {
  return (
    <Fonts v={inter.variable}>
      <SiteReel
        className="sr-ugeafi"
        logo="/reels/ugeafi/logo.png"
        name="UGEAFI"
        domain="ugeafi.org"
        desktop={D("ugeafi")}
        mobile={M("ugeafi")}
        detailTitle="English · Français"
        detail={(t) => (
          <LangToggle
            t={t}
            langs={["EN", "FR"]}
            blocks={[
              { title: "Resilient communities across eastern DRC and South Sudan.", body: "Explore our programs" },
              { title: "Des communautés résilientes à l'est de la RDC et au Soudan du Sud.", body: "Explorer nos programmes" },
            ]}
          />
        )}
        extraTitle="Our Work"
        extra={(t) => (
          <Dropdown
            t={t}
            className="xm-ugeafi"
            items={[
              { label: "DR Congo", sub: "Fizi-Itombwe highlands, eastern DRC" },
              { label: "South Sudan", sub: "Juba and surrounding communities" },
            ]}
            bar={(open) => (
              <>
                <span className="xm-k-link">About</span>
                <span className="xm-k-link" data-on={open || undefined}>
                  Our Work ▾
                </span>
                <span className="xm-u-donate">Donate</span>
              </>
            )}
          />
        )}
        desktopReach={0.75}
      />
    </Fonts>
  );
}

/* ---------------- Gravitas ---------------- */

export function GravitasSiteReel() {
  return (
    <SiteReel
      className="sr-gravitas"
      logo="/reels/gravitas-leadership-institute/logo.png"
      name="Gravitas Leadership Institute"
      domain="gravitasleadershipinstitute.com"
      desktop={D("gravitas-leadership-institute")}
      mobile={M("gravitas-leadership-institute")}
      detailTitle="The hero"
      detail={(t) => <RotatingLine t={t} heading="Dare to Dream." lines={["Live with Gravitas", "Lead with Purpose"]} every={3000} />}
      extraTitle="Frequently asked questions"
      extra={(t) => (
        <Accordion
          t={t}
          every={3000}
          items={[
            { title: "Will the classes be physical?", body: "No, the classes are currently not in-person. However, we plan to provide in-person classes in the future." },
            { title: "What if I miss a live session?", body: "No problem — we will share a recorded session." },
          ]}
        />
      )}
      desktopReach={0.8}
    />
  );
}

/* ---------------- Watsemba Miriam ---------------- */

const MIRIAM_TABS = ["All", "Publications", "▶ YouTube"];
const MIRIAM_POSTS = [
  "One foundation, different stages.",
  "Canon in a content creation era",
  "Caring for the carer",
  "Who needs a national language..?",
];

function BlogTabs({ t }: { t: number }) {
  const tab = Math.floor((t + 1500) / 3000) % 2;
  // ms since this tab was chosen: the rows re-stagger in from it
  const since = (t + 1500) % 3000;
  return (
    <div className="mw-tabs">
      <span className="mw-tabbar" style={{ "--t": tab } as React.CSSProperties}>
        {MIRIAM_TABS.map((x, i) => (
          <span key={x} className="mw-tab" data-on={i === tab || undefined}>
            {x}
          </span>
        ))}
        <span className="mw-underline" style={{ width: tab ? 62 : 18 }} />
      </span>
      <span className="mw-list">
        {(tab === 0 ? MIRIAM_POSTS : MIRIAM_POSTS.slice(1)).map((p, i) => {
          const k = Math.min(1, Math.max(0, (since - i * 70) / 350));
          const e = 1 - Math.pow(1 - k, 3);
          return (
          <span key={`${tab}-${p}`} className="mw-row" style={{ opacity: e, transform: `translateY(${(1 - e) * 8}px)` }}>
            <span>{p}</span>
            <span className="mw-read">Read article →</span>
          </span>
          );
        })}
      </span>
    </div>
  );
}

export function MiriamSiteReel() {
  return (
    <Fonts v={geist.variable}>
      <SiteReel
        className="sr-miriam"
        logo="/reels/watsemba-miriam/logo.svg"
        name="Watsemba Miriam"
        domain="miriamwatsemba.com"
        desktop={D("watsemba-miriam", 2159)}
        mobile={M("watsemba-miriam", 6293)}
        detailTitle="The archive"
        detail={(t) => <BlogTabs t={t} />}
        extraTitle="The menu"
        extra={(t) => (
          <OverlayMenu
            t={t}
            items={["Home", "About", "Photo Stories", "Publications", "Blog"]}
            footer={<span className="mw-foot">Based in Uganda / Available worldwide</span>}
          />
        )}
      />
    </Fonts>
  );
}

/* ---------------- EverFree Uganda ---------------- */

export function EverfreeSiteReel() {
  return (
    <Fonts v={`${figtree.variable} ${sourceSerif.variable} ${script.variable}`}>
      <SiteReel
        className="sr-everfree"
        logo="/reels/everfree-uganda/logo.svg"
        name="EverFree Uganda"
        domain="everfree-uganda.vercel.app"
        desktop={D("everfree-uganda")}
        mobile={M("everfree-uganda")}
        detailTitle="Donate"
        detail={(t) => (
          <Picker
            t={t}
            segLabel="How often"
            segments={["Give once", "Monthly"]}
            chipLabel="Amount (USD)"
            chips={["$25", "$50", "$100", "$250"]}
            label={(seg, chip) => `Give ${["$25", "$50", "$100", "$250"][chip]} ${seg ? "monthly" : "once"}`}
          />
        )}
        extraTitle="The menu"
        extra={(t) => (
          <OverlayMenu
            t={t}
            items={["Home", "About Us", "Our Solutions", "Our Stories", "Connect"]}
            footer={<span className="ef-script">Free to be</span>}
          />
        )}
        desktopReach={0.4}
      />
    </Fonts>
  );
}

/* ---------------- Nancy Kacungira ---------------- */

export function NancySiteReel() {
  return (
    <Fonts v={`${newsreader.variable} ${dmSans.variable}`}>
      <SiteReel
        className="sr-nancy"
        logo="/reels/nancy-kacungira/logo.svg"
        name="Nancy Kacungira"
        domain="nancy-kk.vercel.app"
        desktop={D("nancy-kacungira")}
        mobile={M("nancy-kacungira", 8203)}
        detailTitle="The hero"
        detail={(t) => (
          <RotatingLine
            t={t}
            every={2000}
            heading={
              <>
                Your next opportunity will be decided in a <em>conversation.</em>
              </>
            }
            lines={["Every promotion.", "Every interview.", "Every board presentation.", "Every pitch.", "Every difficult conversation.", "Every negotiation."]}
          />
        )}
        extraTitle="Formats & Delivery"
        extra={(t) => (
          <Accordion
            t={t}
            every={2400}
            items={[
              { title: "Keynote Address", meta: "30–60 min", body: "Best for conference openers and closers." },
              { title: "Panel Moderation", meta: "45–90 min" },
              { title: "Fireside Chat", meta: "30–45 min" },
              { title: "Workshop", meta: "Half/full day" },
              { title: "MC & Hosting", meta: "Custom" },
            ]}
          />
        )}
        desktopReach={0.75}
      />
    </Fonts>
  );
}

/* ---------------- Myriam Sidibe ---------------- */

export function MyriamSiteReel() {
  return (
    <Fonts v={fraunces.variable}>
      <SiteReel
        className="sr-myriam"
        name="Myriam Sidibe"
        domain="myriam-sidibe.vercel.app"
        desktop={D("myriam-sidibe")}
        mobile={M("myriam-sidibe")}
        detailTitle="What Myriam speaks about."
        detail={(t) => (
          <HoverList
            t={t}
            every={3000}
            rows={[
              "Brands for public health and behaviour change",
              "Unlikely allies: coalitions, partnerships and innovative finance",
              "Women in leadership & empowerment",
              "Mission-driven economies and food systems",
            ]}
          />
        )}
        extraTitle="Roles"
        extra={(t) => (
          <Marquee t={t} sep="/" width={1240} items={["Author", "Entrepreneur", "Global Health Practitioner", "Keynote Speaker", "Board Member", "Thought Leader", "Academic"]} />
        )}
        desktopReach={0.75}
      />
    </Fonts>
  );
}

/* ---------------- Zera ---------------- */

export function ZeraSiteReel() {
  return (
    <Fonts v={`${instSerif.variable} ${instSans.variable}`}>
      <SiteReel
        className="sr-zera"
        logo="/reels/zera/logo.svg"
        name="Zera Covenant Scheme"
        domain="zera-covenant-scheme.vercel.app"
        desktop={D("zera")}
        mobile={M("zera", 8888)}
        detailTitle="Why Zera?"
        detail={(t) => (
          <ExpandPanels
            t={t}
            every={3000}
            panels={[
              "Build ownership through shares",
              "Develop consistent saving habits",
              "Position yourself for future investment opportunities",
              "Grow within a community committed to sustainable wealth",
            ]}
          />
        )}
        extraTitle="Membership"
        extra={(t) => <FillButton t={t} label="Become a member" />}
        desktopReach={0.75}
      />
    </Fonts>
  );
}
