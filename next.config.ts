import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // StrictMode double-mounts every client component in dev. Combined with
  // @react-three/fiber + Rapier on /about, that tears down and recreates the
  // WebGL context within ~1 frame and the scene never paints. Production
  // builds don't double-mount, so this is dev-ergonomics only.
  reactStrictMode: false,

  // The Sena flagship embed is a prerendered SvelteKit build living in
  // /public/design/sena-live. Its router expects extensionless paths under
  // the base (/design/sena-live/home), but Next serves public files only at
  // their exact filename. This rewrite maps the extensionless request onto
  // the .html file, so a direct load and the app's own client-side
  // navigation both resolve. The dot-free matcher leaves real asset
  // requests (/_app/*.js, *.css, *.png) untouched.
  async rewrites() {
    return [
      {
        source: "/design/sena-live/:page([^.]+)",
        destination: "/design/sena-live/:page.html",
      },
      // Claude Code Classes is its own Vercel project (claude-code-classes),
      // built with basePath "/claude-code-classes". These two rules serve it
      // from elijahkasujja.com/claude-code-classes: the page itself, and
      // everything under it (its assets, video and /api/register).
      {
        source: "/claude-code-classes",
        destination: "https://claude-code-classes.vercel.app/claude-code-classes",
      },
      {
        source: "/claude-code-classes/:path*",
        destination: "https://claude-code-classes.vercel.app/claude-code-classes/:path*",
      },
    ];
  },
};

export default nextConfig;
