import { ArrowRight, Laptop, MapPin, Phone, Users, Wifi, FileText, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { SEOHead } from "@/components/SEOHead";
import { JsonLd } from "@/components/JsonLd";
import { trackCTAClick } from "@/lib/tracking";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Familienaufstellung online (Einzelsetting per Video) – für Klient:innen
 * außerhalb von Freiburg. Texte stehen direkt hier (DE/EN), FAQ-Antworten
 * stehen bewusst im HTML (<details>), damit Google sie im vorgerenderten
 * HTML lesen kann.
 */

const content = {
  de: {
    eyebrow: "Online · deutschlandweit · auf Deutsch oder Englisch",
    title: "Familienaufstellung online – im Einzelsetting per Video",
    subtitle: "Mit Bodenankern in deinem eigenen Raum. Ohne Gruppe, ohne Anfahrt.",
    introTitle: "Aufstellen, wo du gerade bist",
    intro: [
      "Du wohnst nicht in Freiburg – oder dein Alltag lässt einen Termin in der Praxis gerade nicht zu? Dann können wir genauso gut online arbeiten.",
      "Die Aufstellung findet bei dir zu Hause statt. Du legst die Bodenanker selbst aus, stellst dich auf die Plätze und spürst nach. Ich begleite dich per Video, sehe den Raum und führe dich Schritt für Schritt durch den Prozess. Und oft ist genau das ein Vorteil: Du bist in deiner vertrauten Umgebung – und nimmst das, was sich zeigt, direkt in deinen Alltag mit.",
    ],
    stepsTitle: "So läuft die Online-Aufstellung ab",
    steps: [
      { title: "Kostenloses Orientierungsgespräch", text: "20 Minuten per Telefon oder Video. Wir klären dein Anliegen und schauen, ob die Zusammenarbeit passt." },
      { title: "Kurze Vorbereitung", text: "Du bekommst eine Anleitung: ein ruhiger Raum, ein paar Blätter Papier als Bodenanker, die Kamera so ausgerichtet, dass ich den Boden sehe." },
      { title: "Die Sitzung – 90 Minuten", text: "Erst sprechen wir kurz über dein Thema. Dann legst du die Bodenanker aus, stellst dich darauf, und wir schauen gemeinsam, was sich im System zeigt und was sich lösen will." },
      { title: "Abschluss & nächste Schritte", text: "Wir sortieren, was sichtbar geworden ist, und finden einen konkreten nächsten Schritt für deinen Alltag." },
    ],
    needTitle: "Was du brauchst",
    needs: [
      { Icon: MapPin, text: "Einen ruhigen Raum mit etwa 2 × 2 Metern freier Fläche" },
      { Icon: FileText, text: "Ein paar Blätter Papier und einen Stift" },
      { Icon: Laptop, text: "Laptop, Tablet oder Handy mit Kamera" },
      { Icon: Wifi, text: "Eine stabile Internetverbindung" },
      { Icon: Clock, text: "90 Minuten, in denen dich niemand stört" },
    ],
    priceTitle: "Preis & Rahmen",
    price: "110 €",
    priceUnit: "für 90 Minuten",
    priceLines: [
      "Bezahlt wird nach der Sitzung per Zahlungslink, die Rechnung kommt per E-Mail.",
      "Auf Deutsch oder Englisch – deutschlandweit und international.",
      "Wenn der Preis gerade nicht tragbar ist, sprich es im Orientierungsgespräch an. Wir finden eine Lösung.",
    ],
    faqTitle: "Häufige Fragen zur Online-Aufstellung",
    faqs: [
      { q: "Funktioniert eine Familienaufstellung online überhaupt?", a: "Ja. Im Einzelsetting arbeite ich auch in der Praxis mit Bodenankern statt mit Stellvertretern – und genau das geht online genauso. Du stehst selbst auf den Plätzen und nimmst wahr, was sich verändert. Ich begleite dich dabei über die Kamera." },
      { q: "Brauche ich besondere Technik?", a: "Nein. Ein Laptop, Tablet oder Handy mit Kamera und eine stabile Verbindung reichen. Den Link für die Videositzung bekommst du vor dem Termin." },
      { q: "Was ist, wenn während der Sitzung starke Gefühle hochkommen?", a: "Dann nehmen wir uns die Zeit, die es braucht. Du bestimmst das Tempo. Ich achte darauf, dass du am Ende der Sitzung gut aus dem Prozess herauskommst." },
      { q: "Muss ich meine Familie dazuholen?", a: "Nein. Die Aufstellung machst du für dich allein. Deine Familienmitglieder werden durch die Bodenanker vertreten." },
      { q: "Wie buche ich einen Termin?", a: "Über das kostenlose Orientierungsgespräch. Wenn es passt, bekommst du danach deinen persönlichen Link zur Terminauswahl." },
    ],
    localTitle: "Lieber vor Ort in Freiburg?",
    localText: "Meine Praxis liegt in der Karlstraße 51 in Freiburg. Dort arbeiten wir mit Bodenankern im Praxisraum.",
    localCta: "Familienaufstellung in Freiburg",
    groupText: "Oder in der Gruppe: Aufstellungstage samstags in Freiburg.",
    groupCta: "Zu den Aufstellungstagen",
    cta: "Kostenloses Orientierungsgespräch",
    ctaMicro: "20 Minuten, unverbindlich – per Telefon oder Video.",
  },
  en: {
    eyebrow: "Online · worldwide · in English or German",
    title: "Online family constellation – 1:1 via video",
    subtitle: "With floor anchors in your own space. No group, no travel.",
    introTitle: "A constellation wherever you are",
    intro: [
      "You don't live in Freiburg – or a session at the practice just doesn't fit into your life right now? Then we can work online just as well.",
      "The constellation takes place in your own home. You lay out the floor anchors yourself, step onto the positions and notice what you feel. I accompany you via video, see the room and guide you through the process step by step. Often this is even an advantage: you're in a familiar space – and you take what shows up straight into your everyday life.",
    ],
    stepsTitle: "How the online constellation works",
    steps: [
      { title: "Free discovery call", text: "20 minutes by phone or video. We clarify your concern and see whether we're a good fit." },
      { title: "Short preparation", text: "You get simple instructions: a quiet room, a few sheets of paper as floor anchors, and the camera set up so I can see the floor." },
      { title: "The session – 90 minutes", text: "We start by talking about your topic. Then you lay out the floor anchors, step onto them, and together we look at what shows up in the system and what wants to resolve." },
      { title: "Closing & next steps", text: "We sort through what became visible and find a concrete next step for your everyday life." },
    ],
    needTitle: "What you need",
    needs: [
      { Icon: MapPin, text: "A quiet room with about 2 × 2 metres of free floor space" },
      { Icon: FileText, text: "A few sheets of paper and a pen" },
      { Icon: Laptop, text: "A laptop, tablet or phone with a camera" },
      { Icon: Wifi, text: "A stable internet connection" },
      { Icon: Clock, text: "90 minutes without interruptions" },
    ],
    priceTitle: "Price & details",
    price: "€110",
    priceUnit: "for 90 minutes",
    priceLines: [
      "You pay after the session via payment link; the invoice arrives by email.",
      "In English or German – from anywhere.",
      "If the price isn't manageable right now, mention it in the discovery call. We'll find a solution.",
    ],
    faqTitle: "Questions about online constellations",
    faqs: [
      { q: "Does a family constellation really work online?", a: "Yes. In 1:1 sessions I work with floor anchors instead of stand-ins at the practice, too – and that works online in the same way. You stand on the positions yourself and notice what changes. I accompany you through the camera." },
      { q: "Do I need special equipment?", a: "No. A laptop, tablet or phone with a camera and a stable connection are enough. You'll receive the link for the video session before your appointment." },
      { q: "What if strong emotions come up during the session?", a: "Then we take the time it needs. You set the pace. I make sure you come out of the process well at the end of the session." },
      { q: "Do I need to bring my family?", a: "No. You do the constellation on your own. Your family members are represented by the floor anchors." },
      { q: "How do I book a session?", a: "Through the free discovery call. If it's a good fit, you'll receive your personal link to choose an appointment." },
    ],
    localTitle: "Prefer to meet in Freiburg?",
    localText: "My practice is at Karlstraße 51 in Freiburg. There we work with floor anchors in the practice room.",
    localCta: "Family constellation in Freiburg",
    groupText: "Or in a group: constellation days on Saturdays in Freiburg (in German).",
    groupCta: "Constellation days",
    cta: "Free discovery call",
    ctaMicro: "20 minutes, no obligation – by phone or video.",
  },
};

const FamilienaufstellungOnline = () => {
  const { language, localize } = useLanguage();
  const c = content[language === "en" ? "en" : "de"];
  const pageUrl =
    language === "en"
      ? "https://fels-coach.de/en/online-family-constellation"
      : "https://fels-coach.de/familienaufstellung-online";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: c.title,
        serviceType: language === "en" ? "Online family constellation (1:1)" : "Familienaufstellung online (Einzelsetting)",
        description: c.subtitle,
        url: pageUrl,
        provider: { "@id": "https://fels-coach.de/#service" },
        areaServed: [
          { "@type": "Country", name: "Deutschland" },
          { "@type": "Country", name: "Österreich" },
          { "@type": "Country", name: "Schweiz" },
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: pageUrl,
          availableLanguage: ["de", "en"],
        },
        offers: {
          "@type": "Offer",
          price: "110.00",
          priceCurrency: "EUR",
          description: language === "en" ? "90 minutes, online via video" : "90 Minuten, online per Video",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEOHead />
      <JsonLd />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />

      <main id="main-content" className="flex-1">
        {/* Titel */}
        <section className="pt-20 md:pt-28 pb-14 md:pb-20">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <p className="eyebrow mb-5">{c.eyebrow}</p>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
              {c.title}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground italic font-serif leading-relaxed">{c.subtitle}</p>
            <div className="mt-10">
              <Button size="lg" className="w-full sm:w-auto rounded-lg shadow-[var(--shadow-soft)]" asChild>
                <a
                  href={localize("/kontakt")}
                  onClick={() => trackCTAClick("online_page_hero_cta", "familienaufstellung_online", "link")}
                >
                  <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                  {c.cta}
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="pt-6 md:pt-10 pb-14 md:pb-20 bg-muted/40">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-6 text-center">{c.introTitle}</h2>
            {c.intro.map((p) => (
              <p key={p.slice(0, 20)} className="text-muted-foreground leading-[1.9] text-lg mb-5 last:mb-0">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Ablauf */}
        <section className="py-14 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-10 text-center">{c.stepsTitle}</h2>
            <ol className="grid sm:grid-cols-2 gap-6" role="list">
              {c.steps.map((s, i) => (
                <li key={s.title} className="relative pl-16 pr-6 py-6 md:pl-20 md:pr-8 md:py-7 card-base">
                  <span
                    className="absolute left-4 top-6 md:top-7 inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-secondary-foreground font-serif font-semibold text-sm"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Was du brauchst + Preis */}
        <section className="py-14 md:py-20 bg-muted/40">
          <div className="container mx-auto px-4 max-w-4xl grid md:grid-cols-2 gap-8">
            <div className="card-base p-6 md:p-8">
              <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-6">{c.needTitle}</h2>
              <ul className="space-y-4" role="list">
                {c.needs.map(({ Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-foreground">
                    <Icon className="h-5 w-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-base p-6 md:p-8">
              <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-4">{c.priceTitle}</h2>
              <p className="font-serif text-4xl text-foreground">
                {c.price} <span className="text-base text-muted-foreground font-sans">{c.priceUnit}</span>
              </p>
              <ul className="mt-6 space-y-3 text-muted-foreground leading-relaxed" role="list">
                {c.priceLines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ – Antworten stehen im HTML */}
        <section className="py-14 md:py-20" aria-labelledby="online-faq-heading">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 id="online-faq-heading" className="font-serif text-2xl md:text-3xl font-semibold text-foreground text-center mb-10">
              {c.faqTitle}
            </h2>
            <div className="card-base p-6 md:p-8 divide-y divide-border">
              {c.faqs.map((f) => (
                <details key={f.q} className="group py-4 first:pt-0 last:pb-0">
                  <summary className="cursor-pointer list-none font-medium text-foreground flex justify-between gap-4">
                    {f.q}
                    <span className="text-secondary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Querverweise: vor Ort + Gruppe */}
        <section className="py-14 md:py-20 bg-muted/40">
          <div className="container mx-auto px-4 max-w-3xl grid sm:grid-cols-2 gap-6">
            <div className="card-base p-6">
              <MapPin className="h-5 w-5 text-secondary mb-3" aria-hidden="true" />
              <h2 className="font-serif text-lg font-semibold text-foreground mb-2">{c.localTitle}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c.localText}</p>
              <a
                href={localize("/systemische-familienaufstellung-freiburg")}
                className="inline-flex items-center gap-2 font-medium text-secondary underline underline-offset-4"
              >
                {c.localCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="card-base p-6">
              <Users className="h-5 w-5 text-secondary mb-3" aria-hidden="true" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c.groupText}</p>
              <a
                href="https://fels-familienstellen.de"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTAClick("fels_familienstellen", "familienaufstellung_online", "external_link")}
                className="inline-flex items-center gap-2 font-medium text-secondary underline underline-offset-4"
              >
                {c.groupCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Abschluss-CTA */}
        <section className="py-14 md:py-20">
          <div className="container mx-auto px-4 max-w-2xl text-center">
            <Button size="lg" className="w-full sm:w-auto rounded-lg shadow-[var(--shadow-soft)]" asChild>
              <a
                href={localize("/kontakt")}
                onClick={() => trackCTAClick("online_page_final_cta", "familienaufstellung_online", "link")}
              >
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                {c.cta}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <p className="mt-3 text-sm text-muted-foreground">{c.ctaMicro}</p>
          </div>
        </section>
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default FamilienaufstellungOnline;
