// Shared wording, links and contact details. Longer page text is in each app/<page>/page.tsx.

// Set only for the GitHub Pages draft, which lives under /bipeducation. Empty on the real domain.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Files in public/ need the base path added by hand.
export const asset = (path: string) => `${basePath}${path}`;

// Pages that have not been rebuilt here yet still link to the current WordPress website.
const CURRENT_SITE = "https://bipeducation.com";

export const contact = {
  email: "info@bipeducation.com",
  phone: "+44 (0) 7457 414 072",
  phoneLink: "tel:+447457414072",
  whatsappNumber: "447457414072",
  address: ["International House, 10 Churchill Way", "Cardiff, CF10 2HE", "United Kingdom"],
};
export const whatsappLink = `https://wa.me/${contact.whatsappNumber}`;

/** WhatsApp link with the first message already written. */
export const askAbout = (topic: string) =>
  `${whatsappLink}?text=${encodeURIComponent(`Hello BIPE, I would like to know more about ${topic}.`)}`;

export const links = {
  cpd: `${CURRENT_SITE}/cpd-accredited-courses/`,
  privacy: `${CURRENT_SITE}/privacy/`,
  terms: `${CURRENT_SITE}/terms/`,
};

// Page addresses match the WordPress ones where a page exists there, so that
// Google results and old links keep working after the domain moves.
export const programmes = [
  {
    id: "uk-mba",
    name: "British MBA",
    href: "/mba-top-up-route/",
    summary: "A Level 7 Postgraduate Diploma, then a dissertation stage with a UK partner university, which awards the MBA.",
    level: "RQF Level 7",
    credits: "180 UK credits",
    study: "Online or blended",
  },
  {
    id: "masters",
    name: "European Master’s",
    href: "/european-masters-programmes/",
    summary: "Three degrees in business, computing and education, awarded by the Euro American Institute, Malta.",
    level: "EQF/MQF Level 7",
    credits: "90 ECTS",
    study: "Online, from 18 months",
  },
  {
    id: "dba",
    name: "European DBA",
    href: "/dba-doctorate/",
    summary: "Doctoral research on a real organisational problem, awarded by the Euro American Institute, Malta.",
    level: "EQF/MQF Level 8",
    credits: "180 ECTS",
    study: "Online, from 3 years",
  },
  {
    id: "teacher-training",
    name: "Teacher Training",
    href: "/teacher-training/",
    summary: "Short CPD courses for teachers and education managers, with a route to a European Master of Education.",
    level: "Professional development",
    credits: "CPD certificate",
    study: "Many online or blended",
  },
];

export const mainNav: { name: string; href: string; children?: { name: string; href: string }[] }[] = [
  { name: "Home", href: "/" },
  { name: "About BIPE", href: "/about-us/" },
  { name: "Education", href: "/#education", children: [...programmes, { name: "Online courses", href: "/courses/" }] },
  { name: "Executive Education", href: "/executive-education/" },
  { name: "Consultancy", href: "/corporate-training/" },
  { name: "Research", href: "/research/" },
  { name: "Partnerships", href: "/partnerships/" },
  { name: "Contact", href: "/contact-us/" },
];

// The three European Master’s degrees.
export const masters = [
  {
    id: "mba",
    name: "Business Administration",
    award: "Master of Business Administration (MBA)",
    text: "Strategic business leadership and management, for professionals moving into senior roles.",
    duration: "18 months full-time or 3 years part-time",
  },
  {
    id: "computer-science",
    name: "Computer Science",
    award: "Master of Computer Science (MCS)",
    text: "Advanced computing, with a specialisation in Artificial Intelligence and Data Science or in Cybersecurity.",
    duration: "18 months, fully online",
  },
  {
    id: "education",
    name: "Education",
    award: "Master of Education (M.Ed)",
    text: "Education leadership and pedagogy, for professionals who shape teaching and learning.",
    duration: "18 months full-time or 48 months part-time",
  },
];

// The four numbered circles on the homepage: the European degrees and the British MBA.
export const mastersCircles = [
  ...masters.map((m) => ({
    name: m.name,
    href: `/european-masters-programmes/#${m.id}`,
    note: `European ${m.award}: 90 ECTS, ${m.duration}.`,
  })),
  {
    name: "British MBA",
    href: "/mba-top-up-route/",
    note: "British MBA: a Level 7 Diploma, then a dissertation stage with a UK partner university. 180 UK credits.",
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
    title: "Start a Master’s or the British MBA route",
    text: "You can normally apply directly for a European Master’s in a related field, or take the Level 7 Diploma that leads to the British MBA top-up.",
    routes: ["masters", "uk-mba"],
  },
  {
    id: "level7",
    label: "A Level 7 or postgraduate diploma",
    title: "Top up to an MBA, or ask about the DBA",
    text: "A qualifying Level 7 diploma can take you to the MBA dissertation stage. A full Level 7 qualification may also meet the DBA entry requirement.",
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
    id: "corporate-training",
    href: "/corporate-training/#corporate-training",
    name: "Corporate Training",
    text: "Workshops and programmes in communication, leadership, time management and team collaboration, built around your organisation’s people and priorities.",
    topics: ["Interactive workshops", "Real-world case studies", "Hands-on exercises"],
  },
  {
    id: "executive-development",
    href: "/executive-education/",
    name: "Executive Development",
    text: "Leadership education for managers, senior professionals and directors, connecting academic expertise with practical business challenges.",
    topics: ["Leadership", "Strategic decision-making", "Islamic finance", "Business ethics", "Corporate governance"],
  },
  {
    id: "financial-decision-making",
    href: "/corporate-training/#financial-decision-making",
    name: "Financial Decision-Making",
    text: "Helps managers outside finance understand what the numbers mean and ask the right questions. Available as half-day or multi-day workshops, or one-to-one coaching.",
    topics: ["Financial statements", "Budgeting and forecasting", "Variance analysis", "Cash flow", "Investment decisions"],
  },
  {
    id: "organisational-effectiveness",
    href: "/corporate-training/#organisational-effectiveness",
    name: "Organisational Effectiveness",
    text: "Looks beyond KPIs at the people behind performance, through diagnostics, leadership development and targeted interventions.",
    topics: ["Strengths", "Personality", "Team roles", "Emotional intelligence", "Culture", "Change readiness"],
  },
];

export const books = [
  {
    title: "Finance for Managers",
    subtitle: "A Concise Guidebook for Improved Business Decision-Making",
    text: "For managers who need to understand the financial information behind business decisions.",
    topics: ["Cash and profit", "Variance analysis", "Capital allocation", "Margin management", "Decision-driven dashboards"],
    src: "/images/finance-for-managers.jpg",
    href: "https://link.amazon/B09urGgaw",
  },
  {
    title: "Building the High-Performing Team",
    subtitle: "A Manager’s Guide to Personality, Strengths and Emotional Intelligence",
    text: "A framework for understanding the people and organisational factors that shape team performance.",
    topics: ["Personality", "Strengths", "Team roles", "Emotional intelligence", "Culture and change readiness"],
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

/** Title, description and canonical address for one page. */
export function pageMeta(title: string, description: string, path: string) {
  return {
    title,
    description,
    // The GitHub Pages draft is hidden from search engines, so it has no canonical address.
    ...(basePath ? {} : { alternates: { canonical: path } }),
    openGraph: { title, description, url: path, siteName: "BIPE", locale: "en_GB", type: "website" as const, images: [asset("/images/corporate-training.jpg")] },
  };
}
