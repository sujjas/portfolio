/**
 * The 9:16 frame every reel shares: a 450 × 800 design (rendered at 2.4× to
 * 1080 × 1920), a header with the client's mark, four tiles and a credit.
 *
 *   ┌ header ───────────────┐
 *   │ a  hero UI   (2 cols) │  300
 *   │ b  component (2 cols) │  172
 *   │ c  stat  │ d  extra   │  the rest
 *   └ credit ───────────────┘
 *
 * Tiles are page type around live product UI (the stageshow kit). Each
 * reel's file sets the colours on its root class and fills the tiles from
 * one Stage, so a single cursor can walk the whole grid.
 */
import type { ReactNode } from "react";
import "./reel.css";

export const REEL_W = 450;
export const REEL_H = 800;

export type ReelTile = {
  area: "a" | "b" | "c" | "d";
  title?: ReactNode;
  tone?: "brand" | "alt";
  children: ReactNode;
};

export function ReelFrame({
  className,
  logo,
  name,
  domain,
  tiles,
}: {
  className: string;
  logo: string;
  name: string;
  domain: string;
  tiles: ReelTile[];
}) {
  return (
    <div className={`reel ${className}`}>
      <header className="reel-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="reel-logo" src={logo} alt="" />
        <span className="reel-names">
          <span className="reel-name">{name}</span>
          <span className="reel-eyebrow">Interaction details</span>
        </span>
      </header>
      <div className="reel-grid">
        {tiles.map((t) => (
          <section key={t.area} className={`reel-tile reel-tile--${t.area}`} data-tone={t.tone}>
            {t.title ? <span className="reel-title">{t.title}</span> : null}
            {t.children}
          </section>
        ))}
      </div>
      <footer className="reel-foot">
        <span>Designed and built by Elijah Kasujja</span>
        <span className="reel-domain">{domain}</span>
      </footer>
    </div>
  );
}
