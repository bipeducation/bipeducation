import ProgrammePage from "@/components/ProgrammePage";
import { britishMba } from "@/lib/programmes/british-mba";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "British MBA: Level 7 Diploma and top-up | BIPE",
  "Complete a Level 7 Postgraduate Diploma with BIPE, then a final dissertation stage with a UK partner university, which awards the MBA.",
  "/mba-top-up-route/",
);

export default function Page() {
  return <ProgrammePage programme={britishMba} />;
}
