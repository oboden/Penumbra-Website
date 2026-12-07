// Site-wide settings. Values marked PLACEHOLDER are dummy values (Michael, 7 Dec 2026): replace before launch.
// The README lists every one of them under "Before launch".
export const site = {
  name: "Penumbra",
  tagline: "Design and project execution for residential, hospitality and commercial spaces.",
  email: "hello@penumbra.example", // PLACEHOLDER: enquiries mailbox (.example never delivers)
  phoneDisplay: "+234 555 010 0000", // PLACEHOLDER: dummy number
  whatsappNumber: "2345550100000", // PLACEHOLDER: WhatsApp Business number, digits only
  whatsappMessage: "Hi Penumbra, I'd like to talk about a project.",
  address: "00 Placeholder Street, Lagos, Nigeria", // PLACEHOLDER
  hours: "Mon to Fri, 9am to 6pm", // PLACEHOLDER: confirm
  social: {
    instagram: "#",
    pinterest: "#",
    linkedin: "#",
    youtube: "#",
  },
};

// Home page proof row. The content doc leaves these blank ("__ years · __ projects · __ cities · 1 team"),
// so the first three are PLACEHOLDER round numbers until Penumbra confirms them.
export const stats = [
  { value: "10+", label: "Years delivering spaces" },   // PLACEHOLDER
  { value: "100+", label: "Projects completed" },       // PLACEHOLDER
  { value: "5", label: "Cities" },                      // PLACEHOLDER
  { value: "1", label: "Team from brief to handover" }, // from the content doc
];

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;

// Header links in the Figma order (HOME ABOUT ART SERVICES PROJECTS CONTACT US BLOG), mapped to the
// brief's pages: Art -> Penumbra Living, Blog -> Journal, Contact -> Start a Project, plus Our Approach.
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Projects", href: "/projects/" },
  { label: "Approach", href: "/approach/" },
  { label: "Living", href: "/living/" },
  { label: "Journal", href: "/journal/" },
];

export const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "About", href: "/about/" },
  { label: "Projects", href: "/projects/" },
  { label: "Approach", href: "/approach/" },
  { label: "Journal", href: "/journal/" },
  { label: "Living", href: "/living/" },
  { label: "Contact", href: "/start-a-project/" },
];

// Full-screen menu groups per the content doc.
export const menuGroups = [
  { title: "The Studio", links: [
    { label: "About", href: "/about/" },
    { label: "Our Approach", href: "/approach/" },
    { label: "Journal", href: "/journal/" },
  ]},
  { title: "The Work", links: [
    { label: "All projects", href: "/projects/" },
    { label: "Residential", href: "/projects/?type=residential" },
    { label: "Hospitality", href: "/projects/?type=hospitality" },
    { label: "Commercial", href: "/projects/?type=commercial" },
  ]},
  { title: "Services", links: [
    { label: "Services", href: "/services/" },
  ]},
  { title: "Penumbra Living", links: [
    { label: "Bedding (coming soon)", href: "/living/" },
  ]},
];
