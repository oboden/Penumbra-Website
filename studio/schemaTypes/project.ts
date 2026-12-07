import { defineArrayMember, defineField, defineType } from "sanity";
import { projectTypes } from "./shared";

export const project = defineType({
  name: "project", title: "Projects", type: "document",
  groups: [{ name: "story", title: "Story", default: true }, { name: "details", title: "Details" }, { name: "media", title: "Images" }, { name: "seo", title: "SEO" }],
  fields: [
    defineField({ name: "name", title: "Project name", type: "string", group: "story", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", group: "story", options: { source: "name" }, description: "Becomes /projects/your-slug", validation: (r) => r.required() }),
    defineField({ name: "type", title: "Type", type: "string", group: "details", options: { list: projectTypes, layout: "radio" }, validation: (r) => r.required() }),
    defineField({ name: "kind", title: "Kind of space", type: "string", group: "details", description: "e.g. Private home, Boutique hotel" }),
    defineField({ name: "city", title: "City / area", type: "string", group: "details" }),
    defineField({ name: "year", title: "Year", type: "number", group: "details" }),
    defineField({ name: "status", title: "Status", type: "string", group: "details", options: { list: [{ title: "Completed", value: "completed" }, { title: "In progress", value: "in-progress" }], layout: "radio" }, initialValue: "completed" }),
    defineField({ name: "size", title: "Size", type: "string", group: "details" }),
    defineField({ name: "timeline", title: "Timeline", type: "string", group: "details" }),
    defineField({ name: "scope", title: "Our scope", type: "array", group: "details", of: [{ type: "string" }], options: { list: ["Design", "Procurement", "Project management", "Execution", "Styling"] } }),
    defineField({ name: "openingImage", title: "Opening image", type: "altImage", group: "media" }),
    defineField({ name: "brief", title: "The brief", type: "text", rows: 4, group: "story", description: "2 to 3 sentences on what the client needed." }),
    defineField({ name: "decisions", title: "Key design decisions", type: "array", group: "story", validation: (r) => r.max(3),
      of: [defineArrayMember({ type: "object", name: "decision", fields: [
        defineField({ name: "title", type: "string", title: "Title" }),
        defineField({ name: "text", type: "text", rows: 3, title: "Why this works" }),
        defineField({ name: "image", type: "altImage", title: "Image" }),
      ] })] }),
    defineField({ name: "standardStory", title: "The Penumbra Standard on this project", type: "text", rows: 4, group: "story", description: "One problem caught or corrected." }),
    defineField({ name: "beforeImage", title: "Before / during image", type: "altImage", group: "media" }),
    defineField({ name: "afterImage", title: "After image", type: "altImage", group: "media" }),
    defineField({ name: "gallery", title: "Gallery", type: "array", group: "media", of: [{ type: "altImage" }], options: { layout: "grid" } }),
    defineField({ name: "quote", title: "Client quote", type: "text", rows: 3, group: "story" }),
    defineField({ name: "quoteBy", title: "Quote attribution", type: "string", group: "story", description: "Name or initials" }),
    defineField({ name: "featured", title: "Show on Home page", type: "boolean", group: "details", initialValue: false }),
    defineField({ name: "privacy", title: "Privacy: detail-only images", type: "boolean", group: "details", initialValue: false, description: "Client prefers no identifying views. Show materials, joinery and process only." }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" }),
  ],
  preview: { select: { title: "name", subtitle: "city", media: "openingImage" } },
});
