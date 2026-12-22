import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  { to: "/", key: "nav.home", end: true },
  { to: "/general", key: "nav.general", end: false },
  { to: "/projects", key: "nav.projects", end: false },
  { to: "/updates", key: "nav.updates", end: false },
];

export default function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg-secondary/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border focus:border-line focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-fg"
      >
        {t("nav.skipToContent")}
      </a>

      <div className="site-header__inner page-pad flex min-h-[var(--header-h)] flex-wrap items-center gap-x-4 gap-y-1 py-2">
        <Link
          to="/"
          className="mr-auto truncate font-serif text-[1.05rem] font-black tracking-tight text-fg"
        >
          {t("profile.name")}
        </Link>

        <nav
          aria-label={t("nav.primary")}
          className="order-3 w-full sm:order-none sm:w-auto"
        >
          <ul className="flex items-center gap-5">
            {links.map((link) => {
              const label = t(link.key);

              return (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    className={({ isActive }) =>
                      `ea-nav-link inline-flex min-h-10 items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.16em] transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                        isActive ? "text-accent" : "text-muted"
                      }`
                    }
                  >
                    <span className="ea-roll">
                      <span>{label}</span>
                      <span aria-hidden>{label}</span>
                    </span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
