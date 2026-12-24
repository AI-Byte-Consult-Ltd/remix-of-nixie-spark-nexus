import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger } from
"@/components/ui/dropdown-menu";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useLanguage, Language, localizedPathFor } from "@/contexts/LanguageContext";
import { useLocation, useNavigate } from "react-router-dom";
import Link from "@/components/SiteLink";
import { withTrailingSlash } from "@/lib/canonicalPath";
import logoImg from "@/assets/logo.jpeg";
import { isHalloween } from "@/lib/halloween";
import { isNewYear } from "@/lib/newYear";
import { JOURNAL_LABEL, journalPath, phasedPath, PHASED_BASE_PATHS } from "@/i18n/phasedSeo";
import { isHiddenLang } from "@/i18n/hiddenLangs";

const allLanguages: {code: Language;flag: string;name: string;}[] = [
{ code: "en", flag: "🇬🇧", name: "English" },
{ code: "de", flag: "🇩🇪", name: "Deutsch" },
{ code: "fr", flag: "🇫🇷", name: "Français" },
{ code: "it", flag: "🇮🇹", name: "Italiano" },
{ code: "ar", flag: "🇸🇦", name: "العربية" },
{ code: "zh", flag: "🇨🇳", name: "中文" },
{ code: "pl", flag: "🇵🇱", name: "Polski" },
{ code: "tr", flag: "🇹🇷", name: "Türkçe" },
{ code: "bg", flag: "🇧🇬", name: "Български" },
{ code: "ru", flag: "🇷🇺", name: "Русский" },
{ code: "es", flag: "🇪🇸", name: "Español" },
{ code: "pt", flag: "🇵🇹", name: "Português" }];

// Hidden languages (src/i18n/hiddenLangs.ts) stay translated but are not offered.
const languages = allLanguages.filter((l) => !isHiddenLang(l.code));


const nicsServices = [
{ href: "/trading", label: "NICS Trading Ecosystem", external: false },
{ href: "/nics-games", label: "NICS Games", external: false },
{ href: "/nics-video", label: "NICS Video", external: false },
{ href: "/app-publishing", label: "Apps for Google Play", external: false },
{ href: "https://estate.aibyteconsult.com", label: "NICS Real Estate", external: true },
{ href: "/nics-ecosystem", label: "NICS AI Ecosystem", external: false },
{ href: "/nics-multimedia", label: "NICS Multimedia", external: false }];

// The journal is static HTML outside the SPA (scripts/blog.mjs): plain <a>.
const journalHref = (lang: string) => journalPath(lang);
const journalLabel = (lang: string) => JOURNAL_LABEL[lang] ?? JOURNAL_LABEL.en;

const partnersLink = { href: "https://alessandro-studio.eu", label: "Partners" };


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const { language, setLanguage, t, isRTL } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  // On a page that has language versions (/trading, /ru/trading, ...) switching
  // the language also moves to that version's URL, so the address, canonical
  // and content always agree.
  const switchLanguage = (code: Language) => {
    setLanguage(code);
    const target = localizedPathFor(location.pathname, code);
    if (target && target !== location.pathname) {
      navigate(withTrailingSlash(target) + location.search + location.hash);
    }
  };

  const currentLang = languages.find((l) => l.code === language);

  const navLinks = [
  { href: "/", label: t("nav.home"), isHome: true },
  { href: "/trading", label: t("nav.trading") },
  { href: "/#projects", label: t("nav.projects") },
  { href: "/#contact", label: t("nav.contact") }];


  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    if (href.startsWith("/#") && location.pathname === "/") {
      const id = href.replace("/#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b ${
      isHalloween() ? "halloween-header text-foreground" : isNewYear() ? "newyear-header text-foreground" : "bg-background/80 border-border/50"}`
      }>
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img alt="AI Byte Consult" className="h-10 w-10 rounded-lg object-cover shadow-gold" src="/lovable-uploads/b1735c02-5d33-4028-9bb9-727ffa3db32e.webp" width={128} height={128} />
            <span className="text-xl font-bold tracking-tight">
              <span className="text-gradient-gold">AI Byte</span>
              <span className="text-muted-foreground font-light ml-1.5 uppercase tracking-widest text-sm">Consult</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
            <Link
              key={link.href}
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted/50">
              
                {link.label}
              </Link>
            )}

            <a
              href={journalHref(language)}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted/50">
              {journalLabel(language)}
            </a>

            <a
              href={partnersLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-muted/50">
              {partnersLink.label}
            </a>

            {/* Services Dropdown */}
            <DropdownMenu open={isServicesOpen} onOpenChange={setIsServicesOpen}>
              <DropdownMenuTrigger className="inline-flex items-center justify-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground rounded-full hover:bg-muted/50 h-9 px-4 py-2">
                Services
                <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-48">
                {nicsServices.map((service) =>
                <DropdownMenuItem key={service.href} className="cursor-pointer">
                    {service.external ?
                  <a
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full">
                    
                        {service.label}
                      </a> :

                  <Link to={PHASED_BASE_PATHS.includes(service.href) ? phasedPath(service.href, language) : service.href} className="w-full">
                        {service.label}
                      </Link>
                  }
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center justify-center gap-2 ml-2 rounded-full hover:bg-muted/50 h-9 px-3">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <span className="text-lg">{currentLang?.flag}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={isRTL ? "start" : "end"}>
                {languages.map((lang) =>
                <DropdownMenuItem
                  key={lang.code}
                  onSelect={() => switchLanguage(lang.code)}
                  className={`gap-2 cursor-pointer ${language === lang.code ? "bg-accent" : ""}`}>
                  
                    <span className="text-lg">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {/* Mobile Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-full h-10 w-10 hover:bg-muted/50">
                <span className="text-xl">{currentLang?.flag}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={isRTL ? "start" : "end"}>
                {languages.map((lang) =>
                <DropdownMenuItem
                  key={lang.code}
                  onSelect={() => switchLanguage(lang.code)}
                  className={`gap-2 cursor-pointer ${language === lang.code ? "bg-accent" : ""}`}>
                  
                    <span className="text-lg">{lang.flag}</span>
                    <span>{lang.name}</span>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-full"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}>
              
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen &&
        <nav className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) =>
            <Link
              key={link.href}
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors">
              
                  {link.label}
                </Link>
            )}

              <a
                href={journalHref(language)}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors">
                {journalLabel(language)}
              </a>

              <a
                href={partnersLink.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors">
                {partnersLink.label}
              </a>

              {/* Mobile Services */}
              <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide mt-2">
                Services
              </div>
              {nicsServices.map((service) =>
            service.external ?
            <a
              key={service.href}
              href={service.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors">
              
                    {service.label}
                  </a> :

            <Link
              key={service.href}
              to={PHASED_BASE_PATHS.includes(service.href) ? phasedPath(service.href, language) : service.href}
              onClick={() => setIsMenuOpen(false)}
              className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors">
              
                    {service.label}
                  </Link>

            )}
            </div>
          </nav>
        }
      </div>
    </header>);

};

export default Header;