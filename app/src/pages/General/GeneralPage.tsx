import PersonalInfo from "./PersonalInfo";
import Certifications from "./Certifications";
import Skills from "./Skills";
import Reveal from "../../components/ui/Reveal";
import { useSectionFocus } from "./useSectionFocus";

export default function GeneralPage() {
  useSectionFocus();

  return (
    <div id="general" className="scroll-mt-28 sm:scroll-mt-20">
      <PersonalInfo />
      <Reveal>
        <Certifications />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
    </div>
  );
}
