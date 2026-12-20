import { projects } from "@/content/projects";
import type { Locale } from "@/i18n/config";

export const groups = ["all", "AI product", "game", "visual"] as const;
const categories: Record<string, typeof groups[number]> = {
  "shipped-app": "AI product", "mood-trace": "AI product",
  "shipped-game": "game", "cyber-warfare": "game", "event-visual": "visual",
};

const priority = ["shipped-app", "mood-trace", "event-visual"];
const rank = (slug: string) => priority.includes(slug) ? priority.indexOf(slug) : priority.length;

export function catalog(locale: Locale) {
  return projects.map(p => ({
    slug: p.slug, title: p.title[locale], year: p.year.split(" ")[0],
    group: categories[p.slug] ?? "visual", cover: p.cover,
    video: p.gameItems?.find(item => item.video)?.video?.src,
    href: `/${locale}/projects/${p.slug}/`,
  })).sort((a,b) => rank(a.slug) - rank(b.slug));
}

export type Entry = ReturnType<typeof catalog>[number];
