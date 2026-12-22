import { sortedUpdates } from "../../data/updates";
import { useLanguage } from "../../context/LanguageContext";
import SectionHeading from "../../components/ui/SectionHeading";
import UpdateCard from "./UpdateCard";

export default function UpdatesPage() {
  const { t } = useLanguage();

  return (
    <section className="page-pad w-full py-[clamp(3rem,6vw,5rem)] lg:h-full lg:overflow-hidden lg:py-0">
      <div className="grid gap-10 lg:h-full lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-[clamp(2rem,4vw,4rem)]">
        <aside className="lg:self-start lg:py-[clamp(3rem,6vw,5rem)]">
          <div className="page-header-in">
            <SectionHeading
              as="h1"
              id="updates-heading"
              title={t("sections.updates.title")}
              subtitle={t("sections.updates.subtitle")}
            />
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-muted">
              {t("updates.entries", { n: sortedUpdates.length })}
            </p>
          </div>
        </aside>

        <div className="scrollbar-hidden min-w-0 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:py-[clamp(3rem,6vw,5rem)]">
          {sortedUpdates.length > 0 ? (
            <ol className="page-stagger space-y-6 pb-4">
              {sortedUpdates.map((update) => (
                <li key={update.id}>
                  <UpdateCard update={update} />
                </li>
              ))}
            </ol>
          ) : (
            <div className="border border-line bg-surface p-6 text-sm text-muted">
              {t("updates.empty")}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
