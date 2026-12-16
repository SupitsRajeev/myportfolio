import { articles } from "@/content/blog";
import { certifications } from "@/data/certifications";
import { clients } from "@/data/clients";
import { practice } from "@/data/security";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { toolGroups } from "@/data/tools";
import type { Draftable, ProjectCategory } from "@/types/content";

import { isTbc, SHOW_DRAFTS } from "@/lib/drafts";

export { isTbc, SHOW_DRAFTS };

export function visible<T extends Draftable>(items: T[]): T[] {
  return SHOW_DRAFTS ? items : items.filter((i) => !i.draft);
}

/** Filter out "[TBC] …" strings in production. */
export function visibleText(items?: string[]): string[] {
  if (!items) return [];
  return SHOW_DRAFTS ? items : items.filter((s) => !isTbc(s));
}

export function getProjects() {
  return visible(projects);
}

export function getFeaturedProjects() {
  return getProjects().filter((p) => p.featured).slice(0, 8);
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 2) {
  const current = getProject(slug);
  const rest = getProjects().filter((p) => p.slug !== slug);
  if (!current) return rest.slice(0, limit);
  return rest
    .map((p) => ({
      p,
      score:
        (p.category === current.category ? 2 : 0) +
        p.services.filter((s) => current.services.includes(s)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

export function getProjectCategories(): ProjectCategory[] {
  return [...new Set(getProjects().map((p) => p.category))];
}

export function getExperience() {
  return visible(experience).map((org) => ({ ...org, roles: visible(org.roles) }));
}

export function getToolGroups() {
  return toolGroups
    .map((g) => ({ ...g, tools: visible(g.tools) }))
    .filter((g) => g.tools.length > 0);
}

export function getClients() {
  return clients.filter((c) => c.permission || (SHOW_DRAFTS && c.draft));
}

export function getArticles() {
  return visible(articles).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(slug: string) {
  return getArticles().find((a) => a.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 2) {
  const current = getArticle(slug);
  const rest = getArticles().filter((a) => a.slug !== slug);
  if (!current) return rest.slice(0, limit);
  return [
    ...rest.filter((a) => a.category === current.category),
    ...rest.filter((a) => a.category !== current.category),
  ].slice(0, limit);
}

export function getCertifications() {
  return visible(certifications).sort((a, b) => (b.issued ?? "").localeCompare(a.issued ?? ""));
}

export function getPractice() {
  return visible(practice);
}
