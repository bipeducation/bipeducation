import type { Programme } from "@/components/ProgrammePage";
import { masters } from "@/lib/site";

// Source: bipeducation.com/european-masters-programmes. It gives no module lists or
// assessment details, so those sections are left out until BIPE supplies them.
export const europeanMasters: Programme = {
  title: "Flexible European Master’s",
  lead: "Online Master’s degrees in business, computing and education, designed to fit around your work.",
  topic: "the European Master’s programmes",
  badge: { figure: "90", label: "ECTS credits" },
  facts: [
    ["Level", "EQF/MQF Level 7"],
    ["Length", "From 18 months"],
    ["Study", "100% online"],
    ["Awarded by", "EAI, Malta"],
  ],
  overview: ["Each degree carries 90 ECTS at EQF/MQF Level 7. Choose the one that matches your direction: leading a business, working in technology or shaping education."],
  awarding:
    "The degrees are awarded by the Euro American Institute (EAI), Malta, licensed by the Malta Further and Higher Education Authority, licence 2024-032. BIPE provides applicant guidance and learner support.",
  options: masters,
  entry: {
    intro: "You need both of these:",
    items: [
      "A Bachelor’s degree or equivalent in a related field",
      "Proof of English, which may be waived if you studied in English",
    ],
    note: "Without a Bachelor’s degree, significant professional experience may support entry through Recognition of Prior Learning. Each case goes through an academic review.",
  },
  delivery: ["Fully online", "Induction with your academic team before you start", "Part-time study for the MBA and Master of Education"],
  apply: [
    { name: "Check eligibility", text: "Share your academic background and career goals." },
    { name: "Apply and register", text: "Send your application and supporting documents." },
    { name: "Induction", text: "Meet your academic team and learn the online platform." },
    { name: "Begin", text: "Start your first module." },
  ],
  faqs: [
    { q: "How is this different from the British MBA?", a: "The European MBA is one 90 ECTS degree awarded in Malta. The British MBA combines a UK Level 7 Diploma with a dissertation at a UK university." },
    { q: "Will it be recognised in my country?", a: "Each country, employer or institution decides this for itself. Check with the relevant authority before you apply." },
    { q: "How much does it cost?", a: "Contact us for current fees. We confirm fees and start dates in writing before you register." },
  ],
  related: { text: "Already have a Master’s?", label: "See the European DBA", href: "/dba-doctorate/" },
  next: { title: "Ask about a European Master’s", text: "We confirm fees, start dates and part-time options in writing before you register." },
};
