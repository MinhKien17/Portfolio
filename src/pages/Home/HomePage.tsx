import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import { sortedUpdates } from "../../data/updates";
import { formatDate } from "../../lib/format";

/** Transparent-background silhouette used if the hero portrait fails to load. */
function PortraitFallback() {
  return (
    <svg
      viewBox="0 0 420 520"
      aria-hidden="true"
      className="home-portrait__svg"
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Head and neck */}
      <ellipse
        cx="212"
        cy="146"
        rx="58"
        ry="70"
        fill="color-mix(in srgb, var(--fg) 82%, var(--bg))"
      />
      <rect
        x="184"
        y="202"
        width="56"
        height="44"
        rx="18"
        fill="color-mix(in srgb, var(--fg) 82%, var(--bg))"
      />
      {/* Structured coat shoulders */}
      <path
        d="M54 520 L74 344 C82 288 128 248 184 240 L240 240 C296 248 342 288 350 344 L370 520 Z"
        fill="color-mix(in srgb, var(--fg) 88%, var(--bg))"
      />
      {/* Subtle lapel / turtleneck highlight */}
      <path
        d="M174 238 L212 318 L250 238"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.28"
      />
      <path
        d="M150 250 L196 368 L184 520 M274 250 L228 368 L240 520"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="2.5"
        opacity="0.16"
      />
    </svg>
  );
}

export default function HomePage() {
  const { t, language } = useLanguage();
  const [portraitBroken, setPortraitBroken] = useState(false);

  const name = t("profile.name");
  const nameParts = name.trim().split(/\s+/);
  const nameTop = nameParts[0] ?? name;
  const nameBottom = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";

  const latestProject = projects[0];
  const latestUpdate = sortedUpdates[0];
  const stampLines = t("home.latestUpdate.stamp").split("\n");
  const updateCounter = t("home.latestUpdate.counter", {
    current: "01",
    total: String(sortedUpdates.length).padStart(2, "0"),
  });

  return (
    <section aria-labelledby="home-heading" className="home-hero">
      <h1 id="home-heading" aria-label={name} className="home-stage-name">
        <span className="home-stage-name__top">{nameTop}</span>
        {nameBottom ? (
          <span className="home-stage-name__bottom">{nameBottom}</span>
        ) : null}
      </h1>

      <div className="home-stage-portrait">
        {portraitBroken ? (
          <>
            <PortraitFallback />
            <span className="sr-only">{t("home.portraitAlt", { name })}</span>
          </>
        ) : (
          <img
            src={profile.heroPortrait}
            alt={t("home.portraitAlt", { name })}
            width={595}
            height={592}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="home-portrait__img"
            onError={() => setPortraitBroken(true)}
          />
        )}
      </div>

      <div className="home-bio">
        <p className="home-bio__roles">{t("home.roles")}</p>
        <p className="home-bio__headline">{t("home.headline")}</p>
        <span aria-hidden className="home-bio__rule" />
        <p className="home-bio__copy">{t("home.intro")}</p>

        <nav aria-label={t("home.socialLabel")} className="home-socials">
          {profile.socials.map((social, index) => (
            <Fragment key={social.id}>
              {index > 0 ? (
                <span aria-hidden className="home-socials__sep">
                  /
                </span>
              ) : null}
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="ea-link home-social-link"
              >
                {t(`home.socials.${social.id}`)}
              </a>
            </Fragment>
          ))}
        </nav>
      </div>

      {latestProject ? (
        <aside
          aria-label={t("home.latestProjects.label")}
          className="home-latest-project"
        >
          <Link
            to={`/projects/${latestProject.id}`}
            className="home-project-card"
            aria-label={t(`projects.items.${latestProject.id}.title`)}
          >
            <img
              src={latestProject.thumbnail}
              alt={t(`projects.items.${latestProject.id}.title`)}
              decoding="async"
              className="home-project-card__img"
            />
            <span className="home-project-card__caption">
              {t(`projects.items.${latestProject.id}.title`)}
            </span>
          </Link>

          <div className="home-project-bar">
            <Link to="/projects" className="ea-link home-project-bar__label">
              {t("home.latestProjects.label")}
            </Link>
            <div className="home-project-bar__right">
              <span className="home-project-bar__tags">
                {latestProject.tech.slice(0, 3).join(" / ")}
              </span>
              <Link
                to="/projects"
                aria-label={t("home.latestProjects.all")}
                className="home-project-bar__cta"
              >
                <ArrowUpRight aria-hidden className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            </div>
          </div>
        </aside>
      ) : null}

      {latestUpdate ? (
        <aside
          aria-label={t("home.latestUpdate.eyebrow")}
          className="home-latest-update"
        >
          <Link to={`/updates/${latestUpdate.id}`} className="home-update-card">
            <div className="home-update-card__head">
              <span className="home-update-card__eyebrow">
                {t("home.latestUpdate.eyebrow")}
              </span>
              <span aria-hidden className="home-update-card__stamp">
                {stampLines.map((line, index) => (
                  <span key={index}>{line}</span>
                ))}
              </span>
            </div>

            <div className="home-update-card__body">
              <p className="home-update-card__title">
                {t(`updates.items.${latestUpdate.id}.title`)}
              </p>
              <p className="home-update-card__excerpt">
                {t(`updates.items.${latestUpdate.id}.description`)}
              </p>
            </div>

            <div className="home-update-card__foot">
              <span>{updateCounter}</span>
              <time dateTime={latestUpdate.date}>
                {formatDate(latestUpdate.date, language)}
              </time>
            </div>
          </Link>
        </aside>
      ) : null}
    </section>
  );
}
