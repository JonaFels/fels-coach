import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCMS } from "@/contexts/CMSContext";
import { cn } from "@/lib/utils";
import { trackLinkClick, trackNavToOffers } from "@/lib/tracking";
import logoIcon from "@/assets/coaching-logo-new.webp";

const NAV_ITEMS = [
  
  { key: "nav.familienaufstellung", href: "/systemische-familienaufstellung-freiburg" },
  { key: "nav.online", href: "/familienaufstellung-online" },
  { key: "nav.ueber", href: "/ueber-mich" },
  { key: "nav.angebote", href: "/ablauf-preise" },
  { key: "nav.blog", href: "/blog" },
];

export const Header = () => {
  const { t, localize } = useLanguage();
  const { getImage } = useCMS();
  const logoSrc = getImage("branding.logo", logoIcon);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (key: string, href: string) => {
    trackLinkClick(t(key), href, "header_navigation");
  };

  const handleCTAClick = () => {
    trackNavToOffers("header");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-background/85 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-[4.5rem]">
          {/* Brand */}
          <a href={localize("/")} className="flex-shrink-0 flex items-center gap-2.5 no-underline-effect">
            <span className="relative flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full bg-[hsl(var(--fels-cream))] ring-1 ring-secondary/50 shadow-[var(--shadow-soft)]">
              <img
                src={logoSrc}
                alt="Jona Fels"
                className="h-8 w-8 md:h-9 md:w-9 object-contain"
                width={36}
                height={36}
                loading="eager"
                decoding="async"
              />
            </span>

            <span className="font-serif text-[0.82rem] sm:text-[0.95rem] xl:text-lg font-normal text-foreground tracking-tight leading-tight whitespace-nowrap">
              Jona Fels <span className="text-foreground/60">–</span> {t("header.brandSubtitle")}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-5 ml-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={localize(item.href)}
                onClick={() => handleNavClick(item.key, item.href)}
                className="text-[0.8125rem] font-medium text-foreground/75 hover:text-foreground transition-colors whitespace-nowrap"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          {/* Desktop Right */}
          <div className="hidden xl:flex items-center gap-3 ml-6">
            <LanguageSwitcher />
            <Button
              size="sm"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-lg shadow-[var(--shadow-soft)] text-[0.8rem] px-4"
              asChild
            >
              <a
                href={localize("/kontakt")}
                onClick={handleCTAClick}
              >
                <Phone className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                {t("nav.contact")}
              </a>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden p-2 -mr-2 text-foreground"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "xl:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isMobileMenuOpen ? "max-h-[32rem] pb-4" : "max-h-0"
          )}
        >
          <nav className="flex flex-col gap-1 pt-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={localize(item.href)}
                onClick={() => {
                  handleNavClick(item.key, item.href);
                  setIsMobileMenuOpen(false);
                }}
                className="px-3 py-2.5 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                {t(item.key)}
              </a>
            ))}
            <div className="flex items-center justify-between px-3 pt-3 mt-2 border-t border-border">
              <LanguageSwitcher />
            <Button
              size="sm"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-[var(--shadow-soft)]"
              asChild
            >
              <a
                href={localize("/kontakt")}
                onClick={() => {
                  handleCTAClick();
                  setIsMobileMenuOpen(false);
                }}
              >
                <Phone className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                {t("nav.contactShort")}
              </a>
            </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
