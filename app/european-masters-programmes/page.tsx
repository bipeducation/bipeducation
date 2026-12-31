import ProgrammePage from "@/components/ProgrammePage";
import { europeanMasters } from "@/lib/programmes/european-masters";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "European Master’s programmes, online | BIPE",
  "Online European Master’s degrees in Business Administration, Computer Science and Education, awarded by the Euro American Institute, Malta.",
  "/european-masters-programmes/",
);

export default function Page() {
  return <ProgrammePage programme={europeanMasters} />;
}
