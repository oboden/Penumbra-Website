// Site-wide settings. Values marked TODO are waiting on Penumbra.
export const site = {
  name: "Penumbra",
  tagline: "Design and project execution for residential, hospitality and commercial spaces.",
  email: "hello@penumbra.example", // TODO: enquiries mailbox
  phoneDisplay: "+234 000 000 0000", // TODO
  whatsappNumber: "2340000000000", // TODO: WhatsApp Business number, digits only
  whatsappMessage: "Hi Penumbra, I'd like to talk about a project.",
  address: "Studio address, Lagos, Nigeria", // TODO
  hours: "Mon to Fri, 9am to 6pm", // TODO
  social: {
    instagram: "#",
    pinterest: "#",
    linkedin: "#",
    youtube: "#",
  },
};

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
