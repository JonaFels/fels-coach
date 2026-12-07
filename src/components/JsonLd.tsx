import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Strukturierte Daten (schema.org) direkt im HTML – dadurch auch im
 * vorgerenderten HTML für Suchmaschinen sichtbar.
 */
export const JsonLd = () => {
  const { language } = useLanguage();

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["ProfessionalService", "LocalBusiness"],
          "@id": "https://fels-coach.de/#service",
          name: "Jona Fels – Familienaufstellung Freiburg",
          alternateName: [
            "Jona Fels – Systemische Aufstellungen",
            "Systemische Aufstellungen in Freiburg – Jona Fels",
            "Jona Fels – Systemischer Aufsteller Freiburg",
            "Familienstellen Freiburg – Jona Fels",
            "Familienaufstellung Einzelsitzung Freiburg",
            "Familienstellen Einzelsitzung Freiburg",
            "Familienstellen Einzelsetting Freiburg",
          ],
          url: "https://fels-coach.de",
          telephone: "+4916090369443",
          description:
            "Systemische Familienaufstellung und Aufstellungsarbeit in Freiburg im Breisgau. Unbewusste Familienmuster sichtbar machen und neue Wege entdecken – in Einzelsitzungen mit Bodenankern, vor Ort oder online. 90 Minuten, 110 €.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Karlstraße 51",
            addressLocality: "Freiburg im Breisgau",
            addressRegion: "Baden-Württemberg",
            postalCode: "79104",
            addressCountry: "DE",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 47.9977,
            longitude: 7.8581,
          },
          image: "https://fels-coach.de/logo.png",
          logo: "https://fels-coach.de/logo.png",
          priceRange: "110 €",
          currenciesAccepted: "EUR",
          paymentAccepted: "Credit Card, Debit Card, Bank Transfer",
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "14:00",
              closes: "20:00",
            },
          ],
          areaServed: [
            { "@type": "City", name: "Freiburg im Breisgau" },
            { "@type": "City", name: "Emmendingen" },
            { "@type": "City", name: "Bad Krozingen" },
            { "@type": "City", name: "Breisach am Rhein" },
            { "@type": "City", name: "Müllheim" },
            { "@type": "City", name: "Waldkirch" },
            { "@type": "City", name: "Lörrach" },
            { "@type": "City", name: "Offenburg" },
            {
              "@type": "GeoCircle",
              geoMidpoint: {
                "@type": "GeoCoordinates",
                latitude: 47.9977,
                longitude: 7.8581,
              },
              geoRadius: "50000",
            },
          ],
          sameAs: [
            "https://www.facebook.com/profile.php?id=61562014600393",
            "https://www.instagram.com/jona.fels/",
            "https://www.linkedin.com/in/jona-fels-coach/",
            "https://www.youtube.com/@JonaFels",
          ],
          keywords: [
            "Familienaufstellung Freiburg",
            "Familienstellen Freiburg",
            "Familienstellen",
            "Familienstellen Einzelsitzung",
            "Familienstellen Einzelsetting",
            "Familienstellen Einzelsitzung Freiburg",
            "Familienstellen Einzelsetting Freiburg",
            "Familienaufstellung Einzelsitzung",
            "Familienaufstellung Einzelsitzung Freiburg",
            "Familienaufstellung Einzelsetting",
            "Einzelaufstellung Freiburg",
            "Familienstellen 1 zu 1",
            "Familienstellen mit Bodenankern",
            "systemische Aufstellungen Freiburg",
            "systemischer Coach Freiburg",
            "systemischer Coach",
            "systemische Aufstellungen Freiburg",
            "Coach Freiburg",
            "Aufstellungsarbeit Freiburg",
            "unbewusste Muster auflösen",
            "persönliche Entwicklung Aufstellungsarbeit",
          ],
          founder: {
            "@id": "https://fels-coach.de/#person",
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Aufstellungsangebote",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  "@id": "https://fels-coach.de/#service-familienaufstellung",
                  name: "Systemische 1:1 Aufstellung",
                  description:
                    "Tiefgreifende Einzelsitzung mit systemischer Aufstellungsarbeit und Bodenankern. Unbewusste Familienmuster sichtbar machen und neue Lösungswege entdecken. 90 Minuten, vor Ort in Freiburg oder online.",
                  provider: { "@id": "https://fels-coach.de/#service" },
                  areaServed: "Freiburg im Breisgau",
                  serviceType: "Systemische Familienaufstellung",
                },
                price: "110.00",
                priceCurrency: "EUR",
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price: "110.00",
                  priceCurrency: "EUR",
                  unitText: "90 Minuten",
                },
                availability: "https://schema.org/InStock",
              },
            ],
          },
        },
        {
          "@type": "Person",
          "@id": "https://fels-coach.de/#person",
          name: "Jona Fels",
          knowsLanguage: ["de", "en"],
          givenName: "Jona",
          familyName: "Fels",
          jobTitle: "Systemischer Aufsteller & Familienaufsteller",
          description:
            "Systemischer Aufsteller und Familienaufsteller in Freiburg. Spezialisiert auf Einzelaufstellungen mit Bodenankern, lösungsorientierte Aufstellungsarbeit und persönliche Entwicklung.",
          url: "https://fels-coach.de/ueber-mich",
          image: "https://fels-coach.de/assets/jona-fels-systemisches-coaching.webp",
          telephone: "+4916090369443",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Karlstraße 51",
            addressLocality: "Freiburg im Breisgau",
            addressRegion: "Baden-Württemberg",
            postalCode: "79104",
            addressCountry: "DE",
          },
          sameAs: [
            "https://www.facebook.com/profile.php?id=61562014600393",
            "https://www.instagram.com/jona.fels/",
            "https://www.linkedin.com/in/jona-fels-coach/",
            "https://www.youtube.com/@JonaFels",
          ],
          knowsAbout: [
            "Systemische Familienaufstellung",
            "Familienaufstellung mit Bodenankern",
            "Systemische Aufstellungen",
            "Lösungsorientierte Aufstellungsarbeit",
            "Persönlichkeitsentwicklung",
            "Unbewusste Familienmuster",
          ],
          hasCredential: [
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "Ausbildung",
              name: "Systemischer Familienaufsteller",
            },
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "Ausbildung",
              name: "Heilpraktiker (in Ausbildung)",
            },
          ],
          worksFor: { "@id": "https://fels-coach.de/#service" },
        },
        {
          "@type": "WebSite",
          "@id": "https://fels-coach.de/#website",
          name: "Systemische Aufstellungen in Freiburg – Jona Fels",
          alternateName: "Jona Fels – Familienaufstellung Freiburg",
          url: "https://fels-coach.de",
          description:
            "Systemische Familienaufstellungen und Aufstellungsarbeit in Freiburg im Breisgau. Familienaufstellung im Einzelsetting – unbewusste Muster sichtbar machen.",
          publisher: { "@id": "https://fels-coach.de/#service" },
          inLanguage: ["de", "en"],
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Start",
              item: "https://fels-coach.de",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Angebote",
              item: "https://fels-coach.de/angebote",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Familienaufstellung Freiburg",
              item: "https://fels-coach.de/systemische-familienaufstellung-freiburg",
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "Über mich",
              item: "https://fels-coach.de/ueber-mich",
            },
            {
              "@type": "ListItem",
              position: 5,
              name: "Kontakt",
              item: "https://fels-coach.de/kontakt",
            },
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Muss ich meine Familie zur Aufstellung mitbringen?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Nein – und das ist für viele eine große Erleichterung. Wir arbeiten ausschließlich im geschützten 1:1 Setting in meinem Praxisraum in Freiburg. Statt mit fremden Stellvertretern nutzen wir Bodenanker (z. B. kleine Tücher oder Karten), die wir im Raum positionieren. So entsteht ein klares Bild deines Systems – ohne dass jemand außer dir und mir anwesend ist.",
              },
            },
            {
              "@type": "Question",
              name: "Was ist, wenn während der Sitzung starke Emotionen hochkommen?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Das darf sein – und ich halte den Rahmen für dich. Mein Job ist es, präsent und ruhig dabei zu sein, dich zu begleiten und dafür zu sorgen, dass du am Ende nicht aufgewühlt, sondern geerdet wieder rausgehst. Wir arbeiten in deinem Tempo, nichts wird erzwungen.",
              },
            },
            {
              "@type": "Question",
              name: "Wie viele Sitzungen brauche ich, bis sich etwas verändert?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Das ist sehr individuell. Manche Klient:innen spüren bereits nach einer Aufstellung eine deutliche Entlastung, andere kommen über mehrere Monate in lockerer Folge. Häufig sind 3 bis 6 Sitzungen ein guter Rahmen, um ein Thema wirklich in die Tiefe zu bearbeiten – ich dränge dich aber zu nichts.",
              },
            },
            {
              "@type": "Question",
              name: "Übernimmt die Krankenkasse die Kosten?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Nein. Aufstellungsarbeit und Familienaufstellung sind keine Heilbehandlung im Sinne der gesetzlichen Krankenkassen und werden daher als Selbstzahlerleistung angeboten. Eine Sitzung (90 Min.) kostet 110 €. Dafür bist du frei in der Wahl deines Wegs – ohne Diagnose, ohne Aktenvermerk.",
              },
            },
            {
              "@type": "Question",
              name: "Wie kann ich starten und ist ein Orientierungsgespräch möglich?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Der erste Schritt ist einfach: Frag über den Button auf der Webseite ein kostenloses 20-minütiges Orientierungsgespräch an. So schauen wir, ob die Chemie stimmt und wie ich dich am besten unterstützen kann – völlig unverbindlich.",
              },
            },
            {
              "@type": "Question",
              name: "Wo findet die Aufstellungsarbeit statt und gibt es Wochenend-Termine?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Mein Praxisraum liegt zentral in der Karlstraße 51, 79104 Freiburg im Breisgau (Tram 3). Da viele Klient:innen berufstätig sind, biete ich meine Sitzungen schwerpunktmäßig samstags zwischen 14:00 und 20:00 Uhr an – mit Ruhe und ohne Alltagsstress.",
              },
            },
          ],
        },
      ],
    };

    // Die FAQ-Daten sind deutsch – auf englischen Seiten weglassen.
    if (language === "en") {
      schema["@graph"] = schema["@graph"].filter((node: { "@type"?: unknown }) => node["@type"] !== "FAQPage");
    }

  return (
    <script
      type="application/ld+json"
      data-main-schema="true"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
};
