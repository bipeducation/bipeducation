// All homepage wording, links and contact details live in this file.

// Set only for the GitHub Pages draft, which lives under /bipeducation. Empty on the real domain.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Files in public/ need the base path added by hand.
export const asset = (path: string) => `${basePath}${path}`;

// Inner pages have not been rebuilt yet, so links go to the current website.
// As each page is rebuilt here, change its link to a local path such as "/dba".
const CURRENT_SITE = "https://bipeducation.com";

export const contact = {
  email: "info@bipeducation.com",
  phone: "+44 (0) 7457 414 072",
  phoneLink: "tel:+447457414072",
  whatsappNumber: "447457414072",
  address: ["International House, 10 Churchill Way", "Cardiff, CF10 2HE", "United Kingdom"],
};
export const whatsappLink = `https://wa.me/${contact.whatsappNumber}`;

export const links = {
  about: `${CURRENT_SITE}/about-us/`,
  cpd: `${CURRENT_SITE}/cpd-accredited-courses/`,
  account: `${CURRENT_SITE}/my-account/`,
  privacy: `${CURRENT_SITE}/privacy/`,
  terms: `${CURRENT_SITE}/terms/`,
  corporate: `${CURRENT_SITE}/corporate-training/`,
};

export const programmes = [
  {
    id: "uk-mba",
    name: "UK MBA",
    menuName: "UK MBA (top-up route)",
    summary:
      "Complete a Level 7 Diploma, then a final dissertation stage with a partner UK university, which awards the MBA.",
    facts: [
      ["Level", "RQF Level 7"],
      ["Credits", "180 (120 diploma + 60 top-up)"],
      ["Study", "Online or blended"],
    ],
    href: `${CURRENT_SITE}/mba-top-up-route/`,
  },
  {
    id: "masters",
    name: "European Master’s",
    menuName: "European Master’s",
    summary:
      "Choose Business Administration, Computer Science or Education. Awarded by our academic partner, the Euro American Institute, Malta.",
    facts: [
      ["Level", "EQF/MQF Level 7"],
      ["Credits", "90 ECTS"],
      ["Study", "Online, 18 months full-time"],
    ],
    href: `${CURRENT_SITE}/european-masters-programmes/`,
  },
  {
    id: "dba",
    name: "Doctor of Business Administration",
    menuName: "Doctor of Business Administration",
    summary:
      "Doctoral research on a real problem from your own organisation or sector, in partnership with the Euro American Institute, Malta.",
    facts: [
      ["Level", "EQF/MQF Level 8"],
      ["Credits", "180 ECTS"],
      ["Study", "Online, 3 to 3.5 years full-time"],
    ],
    href: `${CURRENT_SITE}/dba-doctorate/`,
  },
  {
    id: "cpd",
    name: "CPD courses",
    menuName: "CPD courses",
    summary:
      "Shorter courses for managers and executives who want a specific skill rather than a full degree.",
    facts: [
      ["Level", "Professional development"],
      ["Accredited by", "The CPD Certification Service"],
      ["Study", "Many online or blended"],
    ],
    href: links.cpd,
  },
];

export const recognition = [
  { src: "/images/ukrlp.png", w: 500, h: 157, name: "UK Register of Learning Providers", note: "BIPE is provider 10094652" },
  { src: "/images/ncc-level-7.png", w: 400, h: 263, name: "NCC Education", note: "Accredited centre for the Level 7 Diploma" },
  { src: "/images/cpd-member.png", w: 400, h: 365, name: "The CPD Certification Service", note: "BIPE is a member" },
  { src: "/images/mfhea.png", w: 189, h: 241, name: "MFHEA, Malta", note: "Licenses our partner EAI, no. 2024-032" },
];

export const starting = [
  {
    id: "degree",
    label: "A Bachelor’s degree",
    title: "Start a Master’s or the UK MBA route",
    text: "You can normally apply directly for a European Master’s in a related field, or take the Level 7 Diploma that leads to the UK MBA top-up.",
    routes: ["masters", "uk-mba"],
  },
  {
    id: "level7",
    label: "A Level 7 or postgraduate diploma",
    title: "Top up to an MBA, or apply for the DBA",
    text: "A qualifying Level 7 diploma can take you to the MBA dissertation stage. A postgraduate diploma can also meet the DBA entry requirement.",
    routes: ["uk-mba", "dba"],
  },
  {
    id: "masters",
    label: "A Master’s degree",
    title: "Apply for the DBA",
    text: "A Master’s degree meets the academic entry requirement. You also need proof of English, which may be waived if you studied in English.",
    routes: ["dba"],
  },
  {
    id: "experience",
    label: "Work experience, no degree",
    title: "Ask us to assess your experience",
    text: "Significant professional experience may count towards entry to a Master’s or the Level 7 Diploma. Each case goes through an academic review.",
    routes: ["masters", "uk-mba"],
  },
];

export const services = [
  {
    name: "Corporate training",
    text: "Workshops and programmes built around your organisation’s people and priorities.",
    href: links.corporate,
  },
  {
    name: "Executive development",
    text: "Leadership education for managers, senior professionals and directors.",
    href: `${CURRENT_SITE}/books-executive-consultancy/`,
  },
  {
    name: "Financial decision-making",
    text: "Budgeting, forecasting and investment decisions for managers outside finance.",
    href: `${CURRENT_SITE}/financial-decision-making/`,
  },
  {
    name: "Organisational effectiveness",
    text: "Personality, strengths, team roles and culture, applied to how your teams perform.",
    href: `${CURRENT_SITE}/organisational-effectiveness/`,
  },
];

export const books = [
  {
    title: "Finance for Managers",
    subtitle: "A Concise Guidebook for Improved Business Decision-Making",
    text: "For managers who need to understand the financial information behind business decisions.",
    src: "/images/finance-for-managers.jpg",
    href: "https://link.amazon/B09urGgaw",
  },
  {
    title: "Building the High-Performing Team",
    subtitle: "A Manager’s Guide to Personality, Strengths and Emotional Intelligence",
    text: "A framework for understanding the people and organisational factors that shape team performance.",
    src: "/images/high-performing-team.jpg",
    href: "https://link.amazon/B0azNZNyj",
  },
];

export const social = [
  ["LinkedIn", "https://www.linkedin.com/company/bipeducation/"],
  ["Facebook", "https://www.facebook.com/bipeducation/"],
  ["Instagram", "https://www.instagram.com/bipeducation"],
  ["YouTube", "https://www.youtube.com/@BIP-Education786"],
  ["X", "https://x.com/bipeducation786"],
];
