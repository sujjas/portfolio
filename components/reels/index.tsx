"use client";

/** The five 9:16 interaction reels, by case-study slug. */
import "@/components/stageshow/kit/stageshow.css";
import { CassiaSiteReel } from "./cassia-site";
import { DivinusSiteReel, EnterpriseSiteReel, KabojjaSiteReel, NakaseroSiteReel } from "./sites";
import { AerocruiseSiteReel, AyneSiteReel, ElaSiteReel, SpaceForWildlifeSiteReel } from "./last";
import { AmaniSiteReel, EverfreeSiteReel, GravitasSiteReel, MiriamSiteReel, MyriamSiteReel, NancySiteReel, UgeafiSiteReel, ZeraSiteReel } from "./more";

const reels: Record<string, React.ComponentType> = {
  kabojja: KabojjaSiteReel,
  "nakasero-hospital": NakaseroSiteReel,
  divinus: DivinusSiteReel,
  "cassia-lodge": CassiaSiteReel,
  "enterprise-uganda": EnterpriseSiteReel,
  amani: AmaniSiteReel,
  ugeafi: UgeafiSiteReel,
  "gravitas-leadership-institute": GravitasSiteReel,
  "watsemba-miriam": MiriamSiteReel,
  "everfree-uganda": EverfreeSiteReel,
  "nancy-kacungira": NancySiteReel,
  "myriam-sidibe": MyriamSiteReel,
  zera: ZeraSiteReel,
  aerocruise: AerocruiseSiteReel,
  "space-for-wildlife": SpaceForWildlifeSiteReel,
  ayne: AyneSiteReel,
  withela: ElaSiteReel,
};

export function Reel({ slug }: { slug: string }) {
  const C = reels[slug];
  return C ? <C /> : null;
}
