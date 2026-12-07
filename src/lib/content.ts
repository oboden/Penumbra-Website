// Content layer. Reads from Sanity when PUBLIC_SANITY_PROJECT_ID is set at build time,
// otherwise falls back to local placeholder data so the site always builds.
import { createClient } from "@sanity/client";
import { projects as placeholderProjects } from "../data/projects";

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const client = projectId
  ? createClient({ projectId, dataset: "production", apiVersion: "2025-01-01", useCdn: false })
  : null;

export type ProjectCard = { slug: string; name: string; type: string; kind?: string; city?: string; year?: number; image?: string; alt?: string };

const typeLabel: Record<string, string> = { residential: "Residential", hospitality: "Hospitality", commercial: "Commercial" };

export async function getFeaturedProjects(): Promise<ProjectCard[]> {
  if (!client) return placeholderProjects;
  const rows = await client.fetch(`*[_type=="project" && featured==true] | order(year desc)[0...6]{
    "slug": slug.current, name, type, kind, city, year,
    "image": openingImage.asset->url, "alt": openingImage.alt }`);
  return rows.map((r: ProjectCard) => ({ ...r, type: typeLabel[r.type] ?? r.type }));
}
