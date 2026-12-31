import ProgrammePage from "@/components/ProgrammePage";
import { dba } from "@/lib/programmes/dba";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Doctor of Business Administration (DBA), online | BIPE",
  "An online DBA at EQF/MQF Level 8 for experienced professionals, awarded by the Euro American Institute, Malta.",
  "/dba-doctorate/",
);

export default function Page() {
  return <ProgrammePage programme={dba} />;
}
