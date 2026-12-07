import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { trackCTAClick } from "@/lib/tracking";
import { useLanguage } from "@/contexts/LanguageContext";

export const OfferingsCards = () => {
  const { t, language, localize } = useLanguage();

  return (
    <section className="py-28 md:py-36 bg-muted/30">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-14 md:mb-16">
          <p className="eyebrow mb-4">{language === "de" ? "Mein 1:1 Angebot" : "My 1:1 offer"}</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground leading-tight">
            {language === "de" ? "Systemische Aufstellungen im Einzelsetting" : "Systemic constellations in a 1:1 setting"}
          </h2>
        </div>

        <div className="card-base p-8 md:p-12">
          <p className="text-lg md:text-xl text-foreground leading-[1.8]">
            {language === "de"
              ? "In der 1:1-Aufstellung stellen wir dein Thema mit Bodenankern im Raum auf – geschützt, vertraulich und ohne Gruppe. So wird sichtbar, welche Dynamiken aus deiner Herkunftsfamilie gerade mitwirken. Eingebettet ist das immer in ein ruhiges Gespräch: Wir sortieren, was gerade zu viel ist, und finden gemeinsam einen nächsten Schritt, der sich stimmig anfühlt – in Freiburg oder online, auf Deutsch oder Englisch."
              : "In a 1:1 constellation we set up your topic with floor anchors in the room – safely, confidentially and without a group. This makes visible which dynamics from your family of origin are currently at work. It is always embedded in a calm conversation: we sort out what feels like too much right now and find a next step that feels right for you – in Freiburg or online, in English or German."}
          </p>
          <p className="mt-6">
            <Link
              to={localize("/systemische-familienaufstellung-freiburg")}
              onClick={() => trackCTAClick("offering_aufstellung", "homepage_offerings", "link")}
              className="font-medium text-secondary underline underline-offset-4 decoration-1 hover:decoration-2"
            >
              {language === "de" ? "Wie eine Familienaufstellung im Einzelsetting abläuft →" : "How a 1:1 family constellation works →"}
            </Link>
          </p>
        </div>

        {/* Cross-Sell: Gruppenformat */}
        <div className="mt-8 rounded-lg border border-secondary/20 bg-secondary/5 p-6 md:p-8 shadow-[var(--shadow-soft)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/15 flex items-center justify-center">
              <Users className="h-5 w-5 text-secondary" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
                {t("group.homeTitle")}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {t("group.homeText").split("{{link}}").map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <a
                        href="https://fels-familienstellen.de"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackCTAClick("fels_familienstellen", "homepage_offerings", "external_link")}
                        className="font-medium text-secondary underline underline-offset-4 decoration-1 hover:decoration-2"
                      >
                        fels-familienstellen.de
                      </a>
                    )}
                  </span>
                ))}
              </p>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
