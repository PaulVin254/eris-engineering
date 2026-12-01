import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchBots = [
    "Googlebot",
    "Google-Extended",
    "Bingbot",
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "BraveBot",
    "Applebot",
    "Applebot-Extended",
    "meta-externalagent",
    "Twitterbot",
    "facebookexternalhit",
    "*",
  ];

  return {
    rules: aiAndSearchBots.map((userAgent) => ({
      userAgent,
      allow: "/",
    })),
    sitemap: "https://eris.co.ke/sitemap.xml",
    host: "https://eris.co.ke",
  };
}
