import type { Programme } from "@/components/ProgrammePage";

// Sources: BIPE's DBA programme guide (version 6, 29 October 2026) and bipeducation.com/dba-doctorate.
// Where they differ, the programme guide is used because it is newer.
export const dba: Programme = {
  title: "Doctor of Business Administration",
  lead: "Practice-led doctoral research for experienced professionals, studied online alongside your career.",
  topic: "the European DBA",
  badge: { figure: "180", label: "ECTS credits" },
  facts: [
    ["Level", "EQF/MQF Level 8, doctoral"],
    ["Full-time", "3 to 3.5 years"],
    ["Part-time", "6 to 7 years"],
    ["Study", "100% online"],
  ],
  overview: [
    "The DBA combines taught modules in strategy, finance, marketing, governance and leadership with a dissertation on a live project for an organisation.",
    "It sits at the same level as a PhD. The difference is its focus: you investigate a business problem and develop evidence that can improve professional practice.",
  ],
  awarding:
    "The DBA is awarded by the Euro American Institute (EAI), Malta, licensed by the Malta Further and Higher Education Authority, licence 2024-032. EAI makes all admission and academic decisions. BIPE provides applicant guidance and learner support.",
  audience: [
    "Senior managers and executives who want to deepen their strategic expertise",
    "Entrepreneurs and business owners",
    "Management consultants",
    "Government and non-profit professionals",
    "MBA or Master’s graduates who want to carry out original research",
  ],
  outcomes: [
    "Advanced, specialised business knowledge",
    "Applied research skills",
    "Critical thinking and innovation",
    "Evidence-based decision making",
    "Leadership and change management",
    "Ethical and sustainable practice",
  ],
  structure: [
    { size: "60 ECTS", name: "Year 1: foundations", text: "Six taught modules." },
    { size: "10 ECTS", name: "Research design", text: "Your proposal, methodology and data analysis." },
    { size: "110 ECTS", name: "Dissertation", text: "Original research with one-to-one supervision." },
  ],
  modules: [
    { name: "Strategic Financial Management", credits: "10 ECTS", text: "Accounting principles, budgeting, investment appraisal and funding strategy." },
    { name: "Entrepreneurship and Innovation", credits: "10 ECTS", text: "Business models, market analysis and launching new ventures." },
    { name: "Strategic Marketing", credits: "10 ECTS", text: "Market analysis, competitive strategy, segmentation and digital marketing." },
    { name: "Globalisation and Corporate Governance", credits: "10 ECTS" },
    { name: "Developing Strategic Management and Leadership Potential", credits: "10 ECTS", text: "Leading teams, managing change and sustaining performance." },
    { name: "Developing Research Capability", credits: "10 ECTS", text: "Research problems, literature, questions and an initial proposal." },
    { name: "Advanced Research Design and Methodologies", credits: "10 ECTS", text: "Research design, data analysis and choosing the right approach." },
    { name: "Research and Dissertation", credits: "110 ECTS", text: "Independent research on a significant business or organisational issue." },
  ],
  entry: {
    intro: "EAI reviews every application and makes the admission decision. You need:",
    items: [
      "A recognised Master’s degree or a full EQF Level 7 qualification",
      "Proof of English, unless you studied in English or meet another waiver",
      "Basic digital skills for online study",
    ],
    note: "EAI also sets a minimum grade and English score. Ask us for the current figures. Prior experience is considered under EAI’s Recognition of Prior Learning policy.",
  },
  duration: ["Full-time study takes 3 to 3.5 years and part-time study takes 6 to 7 years. The programme represents 4,500 hours of learning in total."],
  delivery: [
    "Fully online, with flexible classes",
    "One-to-one supervision for your dissertation",
    "Access to the online learning platform",
    "An international group of professionals and scholars",
  ],
  assessment: [
    "The dissertation is assessed on its originality and contribution to knowledge, research design, literature review and presentation. You defend it in a viva voce, an oral examination.",
  ],
  faqs: [
    { q: "Who awards the degree?", a: "The Euro American Institute (EAI), Malta. BIPE does not award the qualification." },
    { q: "Is a DBA the same as a PhD?", a: "Both are doctoral qualifications at EQF/MQF Level 8. The DBA focuses on research applied to business and organisational problems." },
    { q: "Will it be recognised in my country?", a: "Each country, employer or institution decides this for itself. Check with the relevant authority before you apply, and ask us if you need documents for that check." },
    { q: "Do I need a GMAT or GRE score?", a: "No." },
    { q: "How much does it cost?", a: "Contact us for the current fee and intake dates. Instalments may be available, and your fee is confirmed in your official EAI documents." },
  ],
  next: { title: "Discuss your research idea", text: "Ask about eligibility, current fees and the next intake." },
};
