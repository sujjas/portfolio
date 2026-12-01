"use client";

/**
 * Site reels for Aerocruise, Space for Wildlife, Ayne and Ela. Live captures
 * plus two real interactions each; every string is the site's own.
 */
import { Barlow, Cormorant_Garamond, Gabarito, Hanken_Grotesk, Quicksand, Sora } from "next/font/google";
import { SiteReel } from "./SiteReel";
import { Dropdown } from "./extras";
import { ChatReply } from "./templates";
import "./last.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-corm" });
const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-barlow" });
const quicksand = Quicksand({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-quick" });
const sora = Sora({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-sora" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-hanken" });
const gabarito = Gabarito({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-gab" });

const cap = (slug: string, file: string, width: number, height: number) => ({ src: `/reels/${slug}/${file}`, width, height });
const Fonts = ({ v, children }: { v: string; children: React.ReactNode }) => (
  <div className={v} style={{ position: "absolute", inset: 0 }}>
    {children}
  </div>
);

/* Product cards: the hover walks the cards, lifting each and showing its button */
function ProductCards({ t, cards, cta }: { t: number; cards: { title: string; price: string }[]; cta: string }) {
  const i = Math.floor((t + 1000) / 2000) % cards.length;
  return (
    <div className="lp-cards">
      {cards.map((c, k) => (
        <span key={c.title} className="lp-card" data-on={k === i || undefined}>
          <span className="lp-card-img" />
          <span className="lp-card-text">
            <span className="lp-card-t">{c.title}</span>
            <span className="lp-card-p">{c.price}</span>
          </span>
          <span className="lp-card-cta">{cta}</span>
        </span>
      ))}
    </div>
  );
}

/* Form tabs: the active tab slides across, the fields below stay put */
function FormTabs({ t, tabs, fields }: { t: number; tabs: string[]; fields: string[] }) {
  const i = Math.floor((t + 750) / 1500) % tabs.length;
  return (
    <div className="lp-form">
      <span className="lp-tabs">
        {tabs.map((x, k) => (
          <span key={x} className="lp-tab" data-on={k === i || undefined}>
            {x}
          </span>
        ))}
      </span>
      {fields.map((f) => (
        <span key={f} className="lp-field">
          {f}
        </span>
      ))}
    </div>
  );
}

/* A sidebar that slides in from the left with its items */
function Sidebar({ t, items }: { t: number; items: string[] }) {
  const c = t % 6000;
  const open = c >= 700 && c < 4900;
  return (
    <div className="lp-side" data-open={open || undefined}>
      <span className="lp-side-burger" aria-hidden>
        ☰
      </span>
      <span className="lp-side-panel">
        {items.map((x, k) => (
          <span key={x} className="lp-side-item" style={{ "--i": k } as React.CSSProperties}>
            {x}
          </span>
        ))}
      </span>
    </div>
  );
}

export function AerocruiseSiteReel() {
  return (
    <Fonts v={`${cormorant.variable} ${barlow.variable}`}>
      <SiteReel
        className="sr-aero"
        logo="/work/logos/aerocruise.png"
        name="Aerocruise"
        domain="aerocruise.co.ke"
        desktop={cap("aerocruise", "home-desktop.jpg", 1280, 6000)}
        mobile={cap("aerocruise", "home-mobile.jpg", 390, 9000)}
        detailTitle="Make your Inquiry"
        detail={(t) => (
          <FormTabs t={t} tabs={["Passenger Charter", "Cargo Charter", "Meet & Assist", "Safaris Inquiry"]} fields={["Departure", "Destination", "Departure Date"]} />
        )}
        extraTitle="Air Charters"
        extra={(t) => (
          <Dropdown
            t={t}
            className="xm-aero"
            items={["Private Charters", "Group Charters", "Specialist Solutions", "Cessna 208 Oasis", "Bombardier Challenger 604"]}
            bar={(open) => (
              <>
                <span className="xm-k-link" data-on={open || undefined}>
                  Air Charters ▾
                </span>
                <span className="xm-k-link">Safaris ▾</span>
                <span className="xm-aero-quote">Get a Quote</span>
              </>
            )}
          />
        )}
        desktopReach={0.8}
      />
    </Fonts>
  );
}

export function SpaceForWildlifeSiteReel() {
  return (
    <Fonts v={quicksand.variable}>
      <SiteReel
        className="sr-sfw"
        logo="/work/logos/space-for-wildlife.avif"
        name="Space for Wildlife"
        domain="spaceforwildlife.org"
        desktop={cap("space-for-wildlife", "home-desktop.jpg", 1280, 6000)}
        mobile={cap("space-for-wildlife", "home-mobile.jpg", 390, 9000)}
        detailTitle="SFW Shop"
        detail={(t) => (
          <ProductCards
            t={t}
            cta="Buy now"
            cards={[
              { title: "White shirt", price: "KES 1500" },
              { title: "Brown shirt", price: "KES 1500" },
              { title: "White tote bag", price: "KES 1800" },
            ]}
          />
        )}
        extraTitle="Our Work"
        extra={(t) => (
          <Dropdown
            t={t}
            className="xm-sfw"
            items={["Building Waterholes", "Tree Planting", "Community Disaster Response"]}
            bar={(open) => (
              <>
                <span className="xm-k-link" data-on={open || undefined}>
                  Our Work ▾
                </span>
                <span className="xm-k-link">Get Involved</span>
                <span className="xm-sfw-donate">Donate</span>
              </>
            )}
          />
        )}
        desktopReach={0.8}
      />
    </Fonts>
  );
}

export function AyneSiteReel() {
  return (
    <Fonts v={sora.variable}>
      <SiteReel
        className="sr-ayne"
        logo="/work/logos/ayne.avif"
        name="Ayne"
        domain="ayne.ug"
        desktop={cap("ayne", "home-desktop.jpg", 1280, 4034)}
        mobile={cap("ayne", "home-mobile.jpg", 320, 5122)}
        detailTitle="New Arrivals"
        detail={(t) => (
          <ProductCards
            t={t}
            cta="Add to Cart"
            cards={[
              { title: "Apple AirTag (2nd Generation)", price: "UGX 170,000" },
              { title: "Fujifilm INSTAX Mini 13", price: "UGX 450,000" },
              { title: "Levelo MagLight 8000mAh", price: "UGX 89,000" },
            ]}
          />
        )}
        extraTitle="Lifestyle"
        extra={(t) => (
          <Dropdown
            t={t}
            className="xm-ayne"
            items={["Grooming Products", "Self care and Beauty", "Cameras and Lighting", "Smart Homes", "Fans"]}
            bar={(open) => (
              <>
                <span className="xm-k-link">Shop</span>
                <span className="xm-k-link" data-on={open || undefined}>
                  Lifestyle ▾
                </span>
                <span className="xm-k-link">Computers</span>
              </>
            )}
          />
        )}
        desktopReach={0.85}
      />
    </Fonts>
  );
}

export function ElaSiteReel() {
  return (
    <Fonts v={`${hanken.variable} ${gabarito.variable}`}>
      <SiteReel
        className="sr-ela"
        logo="/work/logos/withela.png"
        name="Ela"
        domain="withela.com"
        desktop={cap("withela", "home-desktop.jpg", 1280, 900)}
        mobile={cap("withela", "home-mobile.jpg", 390, 844)}
        detailTitle="Hi, I'm Ela."
        detail={(t) => (
          <ChatReply
            t={t}
            prompt="I can help with your relationships, your health and your business."
            chips={["What can you help me with?", "Plan a budget for this week", "Help me sleep better"]}
            reply="I'm Ela, a companion for the three parts of life that take the most out of us: love, health and money."
          />
        )}
        extraTitle="The sidebar"
        extra={(t) => <Sidebar t={t} items={["New chat", "Quizzes", "Get the app", "Your scores", "Chat history"]} />}
      />
    </Fonts>
  );
}
