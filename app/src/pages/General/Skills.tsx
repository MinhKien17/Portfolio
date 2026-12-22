import { Link } from "react-router-dom";
import { skills } from "../../data/skills";
import { useLanguage } from "../../context/LanguageContext";
import SectionHeading from "../../components/ui/SectionHeading";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="skills-heading"
      data-focus-section
      className="page-pad pb-[clamp(3rem,6vw,5rem)]"
    >
      <div data-focus-inner>
        <SectionHeading
          id="skills-heading"
          title={t("skills.title")}
          subtitle={t("skills.subtitle")}
        />

      <div className="marquee overflow-hidden rounded-xl border border-line bg-surface py-4">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-3 pr-3"
            >
              {skills.map((skill) => {
                const label = t(`skills.items.${skill.id}`);
                return (
                  <div
                    key={skill.id}
                    className="flex items-center gap-2 rounded-lg border border-line bg-surface-muted px-3 py-2"
                  >
                    {skill.icon ? (
                      <img
                        src={skill.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5 object-contain"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid h-5 w-5 place-items-center rounded bg-fg text-[0.625rem] font-semibold text-bg"
                      >
                        {label.slice(0, 1)}
                      </span>
                    )}
                    <span className="whitespace-nowrap text-sm font-medium">
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/projects"
          className="inline-block border-b border-accent pb-0.5 text-sm font-medium text-accent transition-colors hover:border-fg hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          {t("skills.cta")}
        </Link>
      </div>
      </div>
    </section>
  );
}
