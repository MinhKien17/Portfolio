import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import { skills } from "../../data/skills";
import InkButton from "../../components/ui/InkButton";
import MaskedWord from "../../components/ui/MaskedWord";
import Written from "../../components/ui/Written";
import ResumeModal from "./ResumeModal";

export default function PersonalInfo() {
  const { t } = useLanguage();
  const name = t("profile.name");
  const [firstName, ...lastParts] = name.split(" ");
  const lastName = lastParts.join(" ");
  const featured = projects[0];
  const [showScrollCue, setShowScrollCue] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollCue(window.scrollY <= 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToCertifications = () => {
    document
      .getElementById("certifications")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-labelledby="profile-heading"
      data-focus-section
      className="page-pad border-b border-line pb-[clamp(3rem,6vw,5.5rem)]"
    >
      <div
        data-focus-inner
        className="relative grid items-start gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
      >
        <div className="min-w-0">

          <Written
            delay={0}
            className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-accent-secondary"
          >
            {t("profile.role")}
          </Written>

          <h1
            id="profile-heading"
            aria-label={name}
            className="mt-3 font-serif text-[clamp(2.8rem,7.4vw,6.6rem)] font-black leading-[0.98] tracking-[-0.035em]"
          >
            <span className="block text-accent-secondary">
              <MaskedWord text={firstName} delay={0.06} />
            </span>
            <span className="block whitespace-nowrap">
              <MaskedWord text={lastName} delay={0.13} />
            </span>
          </h1>

          <p className="mt-6 max-w-[28ch] font-serif text-[clamp(1.3rem,2.5vw,2rem)] leading-[1.3] text-balance">
            <Written delay={0.2}>{t("profile.headline")}</Written>
          </p>

          <p className="general-bio prose-cap mt-5 text-[0.98rem] leading-8 text-muted">
            {t("profile.bio")}
          </p>

          <div className="general-actions mt-7 flex flex-wrap items-center gap-2.5">
            {profile.socials.map((social) => (
              <InkButton
                key={social.id}
                label={t(`profile.socials.${social.id}`)}
                href={social.url}
                icon="up-right"
                external
              />
            ))}

            {featured ? (
              <InkButton
                to={`/projects/${featured.id}`}
                label={t("profile.snapshot.cta")}
                icon="up-right"
              />
            ) : null}

            <InkButton
              label={t("profile.resume")}
              onClick={() => setResumeOpen(true)}
            />
          </div>

          <dl className="general-facts mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-3">
            {profile.facts.map((fact) => (
              <div key={fact}>
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                  {t(`profile.facts.${fact}.label`)}
                </dt>
                <dd className="mt-1 text-xs leading-5">
                  {t(`profile.facts.${fact}.value`)}
                </dd>
              </div>
            ))}
          </dl>

        </div>

        <aside className="general-snapshot w-full max-w-[26rem] lg:ml-auto lg:max-w-[27rem] lg:pt-6">
          <div className="flex flex-col border border-line bg-surface p-2.5 shadow-sm">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted">
              <img
                src={profile.photo}
                alt={t("profile.snapshot.portraitAlt", { name })}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="general-snapshot__img h-full w-full object-cover object-top"
              />
              <span className="general-snapshot__status absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-full border border-line bg-bg/90 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-fg backdrop-blur">
                <span aria-hidden className="status-dot" />
                {t("profile.status")}
              </span>
            </div>

            <div className="p-4">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-muted">
                {t("profile.snapshot.eyebrow")}
              </p>

              <p className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
                {t("profile.snapshot.stack")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {skills.slice(0, 6).map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-full border border-line bg-surface-muted px-2 py-0.5 font-mono text-[0.625rem] text-muted"
                  >
                    {t(`skills.items.${skill.id}`)}
                  </span>
                ))}
              </div>


            </div>
          </div>
        </aside>

        <button
          type="button"
          onClick={scrollToCertifications}
          aria-label={t("actions.scrollDown")}
          aria-hidden={!showScrollCue || undefined}
          tabIndex={showScrollCue ? 0 : -1}
          className={`group absolute bottom-0 left-[61%] z-10 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-muted/80 transition-all duration-300 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:inline-flex ${
            showScrollCue
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0"
          }`}
        >
          <span className="font-mono text-[0.75rem] tracking-[0.04em]">
            {t("actions.scrollDown")}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </button>
      </div>
      {resumeOpen ? (
        <ResumeModal onClose={() => setResumeOpen(false)} />
      ) : null}
    </section>
  );
}
