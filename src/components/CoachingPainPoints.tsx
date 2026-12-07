import { CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const CoachingPainPoints = () => {
  const { language } = useLanguage();
  const isDe = language === "de";

  const painPoints = isDe
    ? [
        "… der Job nicht mehr passt, aber unklar ist, was stattdessen kommen soll.",
        "… sich in Beziehungen dieselben Konflikte immer wiederholen.",
        "… innen ständig Unruhe ist und das Gefühl, festzustecken.",
        "… eine große Entscheidung ansteht und du nicht weißt, wohin.",
      ]
    : [
        "… your job no longer fits, but it's unclear what should come instead.",
        "… the same conflicts keep repeating in your relationships.",
        "… there's constant restlessness inside and a feeling of being stuck.",
        "… a big decision is due and you don't know which way to go.",
      ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden isolate">
      <div className="container mx-auto px-4 max-w-4xl relative">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground text-center mb-6 leading-tight">
        {isDe
            ? "Wann ist eine systemische Aufstellung das Richtige für dich?"
            : "When is a systemic constellation right for you?"}
        </h2>
        <p className="text-muted-foreground text-lg leading-[1.9] text-center mb-12 max-w-2xl mx-auto">
          {isDe
            ? "Kennst du das? Du denkst und denkst – und drehst dich trotzdem im Kreis. Oft kommen Menschen zu mir, wenn …"
            : "Does this sound familiar? You think and think – and still go round in circles. People often come to me when …"}
        </p>

        <ul className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto" role="list">
          {painPoints.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-lg border border-border/40 bg-card/60 px-5 py-4 shadow-[var(--shadow-soft)]"
            >
              <CheckCircle
                className="h-5 w-5 text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="text-foreground text-sm md:text-base leading-relaxed">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
