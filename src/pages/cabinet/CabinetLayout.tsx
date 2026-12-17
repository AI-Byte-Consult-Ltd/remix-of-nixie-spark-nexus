import { useEffect, useMemo } from "react";
import { Navigate, Outlet, useLocation, useOutletContext } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CabinetLanguageSwitch } from "@/features/cabinet/CabinetLanguageSwitch";
import { CabinetSidebar } from "@/features/cabinet/CabinetSidebar";
import { CABINET_LANGUAGES, createCabinetTranslator } from "@/features/cabinet/i18n";
import { callCabinetApi, CabinetApiError } from "@/features/cabinet/api";
import { hasCabinetUser, isTelegramLinked, useCabinetAuth } from "@/features/cabinet/useCabinetAuth";
import { LinkTelegramNotice } from "@/features/cabinet/LinkTelegramNotice";
import { useCabinetQuery } from "@/features/cabinet/useCabinetQuery";
import type { CabinetLanguage, DashboardResponseData } from "@/features/cabinet/types";
import { Wallet } from "lucide-react";
import { useInstallableApp } from "@/lib/installableApp";
import { isDesktopApp, useDesktopLicense } from "@/features/cabinet/license";
import { DesktopLicenseGate } from "@/features/cabinet/DesktopLicenseGate";
import { useAppTheme, useHtmlDarkClass } from "@/lib/appTheme";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cabinetPageKey, trackUsage } from "@/lib/usageAnalytics";

// One "app_opened" per page load (the Windows app or a browser tab).
let appOpenTracked = false;

// Pages the Windows app opens without a license: where the key is shown,
// bought, or the account is set up.
const LICENSE_FREE_PATHS = ["/cabinet/license", "/cabinet/subscription", "/cabinet/account", "/cabinet/support"];

export interface CabinetOutletContext {
  session: string;
  user: NonNullable<ReturnType<typeof useCabinetAuth>["user"]>;
  language: CabinetLanguage;
  t: ReturnType<typeof createCabinetTranslator>;
  updateSession: (session: string) => void;
  callApi: typeof callCabinetApi;
  logout: () => void;
  auth: ReturnType<typeof useCabinetAuth>;
}

export const useCabinetOutletContext = () => useOutletContext<CabinetOutletContext>();

const CabinetLayout = () => {
  const { language: siteLanguage } = useLanguage();
  const auth = useCabinetAuth();
  useInstallableApp("trading");

  const cabinetLanguage: CabinetLanguage = useMemo(() => {
    return (CABINET_LANGUAGES as string[]).includes(siteLanguage)
      ? (siteLanguage as CabinetLanguage)
      : "en";
  }, [siteLanguage]);

  const t = useMemo(() => createCabinetTranslator(cabinetLanguage), [cabinetLanguage]);
  const location = useLocation();
  const { isAuthenticated, refresh } = auth;
  const { theme } = useAppTheme();
  useHtmlDarkClass(theme);
  const desktop = useMemo(() => isDesktopApp(), []);
  const license = useDesktopLicense(
    desktop && isAuthenticated && hasCabinetUser(auth.user),
    auth.session,
  );

  // Once per visit: renews the session and picks up sign-in methods (and a
  // Telegram link) added on another device.
  useEffect(() => {
    if (isAuthenticated) void refresh(cabinetLanguage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  // Usage statistics: one app start per load plus every cabinet page. The
  // Trader screens (/cabinet/trader/...) report themselves from the panel.
  useEffect(() => {
    if (!isAuthenticated || !auth.session) return;
    if (!appOpenTracked) {
      appOpenTracked = true;
      trackUsage("app_opened", { language: cabinetLanguage }, auth.session);
    }
    const page = cabinetPageKey(location.pathname);
    if (page && !page.startsWith("trader")) {
      trackUsage("page_opened", { page, language: cabinetLanguage }, auth.session);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, location.pathname]);

  if (auth.isLoading) {
    return (
      <main className="grid min-h-screen place-items-center bg-background text-sm text-muted-foreground">
        {t("loading")}
      </main>
    );
  }

  if (!auth.isAuthenticated || !auth.session || !auth.user) {
    // Remember a deep link (e.g. a lesson opened from the bot) so the
    // user lands back on it after signing in.
    try {
      if (location.pathname !== "/cabinet" && location.pathname.startsWith("/cabinet/")) {
        sessionStorage.setItem("cabinet_return_to", location.pathname + location.search);
      }
    } catch {
      /* storage unavailable: fall back to the cabinet home */
    }
    return <Navigate to="/cabinet/login" replace />;
  }

  const context: CabinetOutletContext = {
    session: auth.session,
    user: auth.user,
    language: cabinetLanguage,
    t,
    updateSession: auth.updateSession,
    callApi: callCabinetApi,
    logout: auth.logout,
    auth,
  };

  const telegramLinked = isTelegramLinked(auth.user);
  // Telegram is optional: only a session without any cabinet user (id 0,
  // minted before 2026-12-17 and not yet refreshed) gets the notice.
  const showLinkNotice = !hasCabinetUser(auth.user) && location.pathname !== "/cabinet/account";

  return (
    <>
      <SEO
        title="NICS Trading Ecosystem — Cabinet"
        description="Personal cabinet for NICS Trading Ecosystem subscribers."
        canonical="https://aibyteconsult.com/cabinet"
        noindex
      />
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background text-foreground">
          <CabinetSidebar t={t} user={auth.user} onLogout={auth.logout} />
          <SidebarInset className="bg-transparent">
            <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="md:hidden" />
                <span className="text-sm font-medium md:hidden">{t("appTitle")}</span>
                <CabinetLanguageSwitch className="md:hidden" />
              </div>
              <div className="flex items-center gap-2">
              <ThemeToggle language={cabinetLanguage} />
              {telegramLinked && (
                <CashbackBadge
                  session={auth.session}
                  language={cabinetLanguage}
                  onRenewedToken={auth.updateSession}
                  label={t("cashbackLabel")}
                />
              )}
              </div>
            </div>
            <div className="flex-1 px-4 py-6 md:px-8 md:py-8">
              {showLinkNotice ? (
                <LinkTelegramNotice
                  t={t}
                  onTelegramAuth={(user) => auth.login(user, cabinetLanguage)}
                />
              ) : desktop &&
                license.state.status !== "ok" &&
                !LICENSE_FREE_PATHS.includes(location.pathname) ? (
                <DesktopLicenseGate
                  language={cabinetLanguage}
                  state={license.state}
                  onActivate={license.activate}
                />
              ) : (
                <Outlet context={context} />
              )}
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </>
  );
};

interface CashbackBadgeProps {
  session: string;
  language: CabinetLanguage;
  onRenewedToken: (token: string) => void;
  label: string;
}

const CashbackBadge = ({ session, language, onRenewedToken, label }: CashbackBadgeProps) => {
  const { data } = useCabinetQuery<DashboardResponseData>({
    action: "dashboard",
    session,
    language,
    onRenewedToken,
  });

  const amount = data?.dashboard?.cashbackAvailableXtr ?? 0;

  return (
    <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5">
      <Wallet className="h-4 w-4 text-primary" />
      <span className="text-xs font-medium text-primary/80">{label}</span>
      <span className="text-sm font-semibold text-foreground">{amount} XTR</span>
    </div>
  );
};

export default CabinetLayout;

export { CabinetApiError };
