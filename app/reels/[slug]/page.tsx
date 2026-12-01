import { notFound } from "next/navigation";
import { ReelGate } from "@/components/reels/ReelGate";
import { reelSlugs } from "@/components/reels/slugs";

/**
 * Development-only page that holds one 9:16 reel at its design size, for
 * scripts/case-video/reel.mjs to render to video. Never served in production.
 */
export const metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return process.env.NODE_ENV === "production" ? [] : reelSlugs.map((slug) => ({ slug }));
}

export default async function ReelPage({ params }: { params: Promise<{ slug: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { slug } = await params;
  if (!reelSlugs.includes(slug)) notFound();
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2147483000, background: "#fff" }}>
      <div id="reel" style={{ position: "relative", width: 450, height: 800 }}>
        <ReelGate slug={slug} />
      </div>
    </div>
  );
}
