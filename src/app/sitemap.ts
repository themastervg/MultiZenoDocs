import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import commands from "@/lib/commands.json";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/docs/getting-started", "/docs/quick-start", "/docs/inviting-the-bot", "/docs/permissions", "/commands", "/features", "/docs/dashboard", "/docs/troubleshooting", "/docs/faq", "/support", "/changelog", ...commands.map(command => `/commands/${encodeURIComponent(command.slug)}`)];
  return paths.map(path => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
