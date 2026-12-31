import topics from "./strategic-management.json";

// What the public course pages show. On the live server this comes from the database,
// which starts with the course below. The GitHub Pages draft always shows this file.
export type LessonKind = "lesson" | "quiz";
export type CourseOutline = {
  slug: string;
  title: string;
  summary: string;
  outcomes: string[];
  audience: string[];
  /** In pence. null means no fee is shown and people enquire instead. */
  price: number | null;
  topics: { title: string; summary: string; lessons: { title: string; kind: LessonKind; minutes: number | null }[] }[];
};

type StarterLesson = CourseOutline["topics"][number]["lessons"][number] & { body: string };
type StarterCourse = Omit<CourseOutline, "topics"> & {
  topics: { title: string; summary: string; lessons: StarterLesson[] }[];
};

// Text from the WordPress course page. Videos, handouts and quiz questions are added in the
// admin area and never belong here, because this repository is public.
export const starterCourses: StarterCourse[] = [
  {
    slug: "strategic-management-l7dmb",
    title: "Strategic Management",
    summary:
      "How organisations analyse their position, choose a direction and put strategy into action, taught through video lessons, handouts and a quiz for every topic.",
    outcomes: [
      "Understand the meaning, nature and importance of strategic management.",
      "Analyse an organisation’s external and internal strategic environment.",
      "Apply frameworks such as PESTEL, Porter’s Five Forces, SWOT, VRIO and the Value Chain.",
      "Evaluate organisational resources, capabilities and competitive advantage.",
      "Understand the role of organisational culture, history and stakeholders in strategy.",
      "Analyse business-level and corporate-level strategic choices.",
      "Evaluate approaches to strategic development, including organic growth, mergers, acquisitions and alliances.",
      "Understand innovation, entrepreneurship and internationalisation strategies.",
      "Evaluate strategic options for suitability, acceptability and feasibility.",
      "Understand strategic leadership, organisational change and strategy implementation.",
    ],
    audience: [
      "Level 7 postgraduate students of business and management.",
      "Learners progressing towards postgraduate qualifications such as an MBA.",
      "Managers and executives involved in strategic planning and decision-making.",
      "Entrepreneurs and business owners who want to strengthen their strategic skills.",
    ],
    price: null,
    topics: topics.map((t, i) => ({
      title: t.title,
      summary: t.summary,
      lessons: [
        { title: t.title, kind: "lesson", minutes: t.minutes, body: `${t.notes}\n## Main idea\n${t.mainIdea}` },
        ...(i === 0
          ? ([
              { title: "Practical organisational case study", kind: "lesson", minutes: null, body: "" },
              { title: "E-books", kind: "lesson", minutes: null, body: "" },
            ] as StarterLesson[])
          : []),
        { title: `Quiz: ${t.title}`, kind: "quiz", minutes: null, body: "" },
      ],
    })),
  },
];
