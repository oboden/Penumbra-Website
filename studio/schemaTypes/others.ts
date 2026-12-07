import { defineField, defineType } from "sanity";
import { projectTypes } from "./shared";

// Categories from the content doc's content series
const journalCategories = ["Why This Works", "Material Matters", "The Making Of", "Inside the Brief", "Penumbra Notes"];

export const journal = defineType({
  name: "journal", title: "Journal", type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "category", type: "string", options: { list: journalCategories } }),
    defineField({ name: "date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "cover", type: "altImage" }),
    defineField({ name: "excerpt", type: "text", rows: 3 }),
    defineField({ name: "body", type: "array", of: [{ type: "block" }, { type: "altImage" }] }),
    defineField({ name: "relatedProjects", title: "Related projects", type: "array", of: [{ type: "reference", to: [{ type: "project" }] }] }),
    defineField({ name: "seo", type: "seo" }),
  ],
  orderings: [{ title: "Newest", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
});

export const testimonial = defineType({
  name: "testimonial", title: "Testimonials", type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "name", title: "Name or initials", type: "string" }),
    defineField({ name: "projectType", title: "Project type", type: "string", options: { list: projectTypes } }),
    defineField({ name: "city", type: "string" }),
    defineField({ name: "showOnHome", title: "Show on Home page", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "name", subtitle: "quote" } },
});

export const teamMember = defineType({
  name: "teamMember", title: "Team", type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "portrait", type: "altImage" }),
    defineField({ name: "bio", title: "Short bio", type: "text", rows: 3 }),
    defineField({ name: "order", type: "number", description: "Lower numbers show first" }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
});
