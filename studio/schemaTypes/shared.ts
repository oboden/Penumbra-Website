import { defineField, defineType } from "sanity";

// Image with required alt text (WCAG: alt text on every image)
export const altImage = defineType({
  name: "altImage", title: "Image", type: "image", options: { hotspot: true },
  fields: [defineField({ name: "alt", title: "Alt text", type: "string", description: "Describe the image for people using screen readers.", validation: (r) => r.required() })],
});

export const seo = defineType({
  name: "seo", title: "SEO", type: "object", options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: "title", title: "Meta title", type: "string", validation: (r) => r.max(60).warning("Keep under 60 characters") }),
    defineField({ name: "description", title: "Meta description", type: "text", rows: 3, validation: (r) => r.max(160).warning("Keep under 160 characters") }),
    defineField({ name: "ogImage", title: "Social share image", type: "image" }),
  ],
});

export const projectTypes = [
  { title: "Residential", value: "residential" },
  { title: "Hospitality", value: "hospitality" },
  { title: "Commercial", value: "commercial" },
];
