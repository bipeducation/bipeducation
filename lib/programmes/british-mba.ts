import type { Programme } from "@/components/ProgrammePage";

// Sources: bipeducation.com/mba-top-up-route and /entry-requirements-and-fees. The
// unit names come from BIPE's Level 7 Diploma information pack.
export const britishMba: Programme = {
  title: "Flexible British MBA",
  lead: "Complete a Level 7 Postgraduate Diploma with BIPE, then a final dissertation stage with a UK partner university, which awards your MBA.",
  topic: "the British MBA",
  badge: { figure: "180", label: "UK credits" },
  facts: [
    ["Level", "RQF Level 7"],
    ["Diploma length", "15 months"],
    ["Weekly study", "At least 5 to 6 hours"],
    ["Study", "Online or blended"],
  ],
  overview: [
    "The top-up route splits a UK MBA into two parts. You study the taught part as a Level 7 Diploma while you work, then complete your dissertation with a university.",
    "If you only want one subject, you can take a single 20-credit unit certificate.",
  ],
  awarding:
    "NCC Education awards the Level 7 Diploma in Business Management, which is regulated by Ofqual. BIPE is an accredited NCC Education centre. The partner university awards the MBA and makes its own admission decision.",
  audience: [
    "Professionals who want an MBA without a career break",
    "Managers and executives preparing for leadership roles",
    "Entrepreneurs who want stronger strategic knowledge",
  ],
  structure: [
    { size: "120 credits", name: "Level 7 Postgraduate Diploma", text: "Six units of 20 credits, equal to the taught part of an MBA." },
    { size: "60 credits", name: "MBA top-up dissertation", text: "A dissertation or consultancy project on a real business problem, supervised by the university." },
  ],
  modules: [
    { name: "Strategic Management", credits: "Core, 20 credits" },
    { name: "Corporate Finance and Decision Making", credits: "Core, 20 credits" },
    { name: "Leadership, People and Change", credits: "20 credits" },
    { name: "Project Management", credits: "20 credits" },
    { name: "Entrepreneurship and Innovation", credits: "20 credits" },
    { name: "Digital Marketing and Communications", credits: "20 credits" },
    { name: "International Marketing Strategy", credits: "20 credits" },
    { name: "Information Systems and Knowledge Management", credits: "20 credits" },
  ],
  modulesNote: "You choose six of these eight units, including the two core units.",
  entry: {
    intro: "You normally need one of these:",
    items: [
      "A Bachelor’s degree or another Level 6 qualification",
      "A relevant professional qualification",
      "Relevant managerial work experience, subject to assessment",
    ],
    note: "If your earlier study was not in English, you also need to show your level of English. The university may ask for a higher score for the top-up stage.",
  },
  duration: ["The diploma takes 15 months, with at least 5 to 6 hours of study a week. The university confirms the length of the dissertation stage."],
  delivery: ["Live online classes", "Learning materials developed by UK academics", "Full-time or part-time study"],
  assessment: ["The diploma can be completed through written assignments, with no exams. The top-up stage is assessed by your dissertation or project."],
  faqs: [
    { q: "Who awards the MBA?", a: "The UK partner university. BIPE delivers the Level 7 Diploma that leads to it." },
    { q: "Can I stop after the diploma?", a: "Yes. The Level 7 Diploma is a complete 120-credit postgraduate qualification." },
    { q: "Can I go on to a doctorate?", a: "Yes, an MBA can support an application for the European DBA." },
    { q: "How much does it cost?", a: "Contact us for current fees. Instalments are available for the diploma." },
  ],
  related: { text: "Prefer a European degree?", label: "Compare the European Master’s", href: "/european-masters-programmes/" },
  next: { title: "Ask about the British MBA", text: "We can tell you which partner universities are available, current fees and start dates." },
};
