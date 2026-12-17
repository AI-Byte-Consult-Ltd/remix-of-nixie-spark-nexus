import type { ReactNode } from "react";
import logo from "./nics-logo.webp";

/*
 * Brand look of the Google Play app: the start screen (splash) and the
 * background of the sign-in screen. Same colours as the store feature graphic:
 * deep navy, a blue glow top-left, an amber glow bottom-right.
 */

export const BrandBackground = ({ children }: { children: ReactNode }) => (
  <div className="relative min-h-screen overflow-hidden bg-[#050811] text-white">
    <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#1d4ed8]/35 blur-[120px]" />
    <div className="pointer-events-none absolute -bottom-48 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#ea580c]/25 blur-[130px]" />
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.07]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
      }}
    />
    <div className="relative">{children}</div>
  </div>
);

export const BrandLogo = ({ size = 88 }: { size?: number }) => (
  <div
    className="mx-auto overflow-hidden rounded-[28%] bg-white shadow-[0_0_60px_rgba(251,146,60,0.35),0_20px_50px_rgba(0,0,0,0.5)]"
    style={{ width: size, height: size }}
  >
    <img src={logo} alt="NICS Trading" className="h-full w-full object-cover" draggable={false} />
  </div>
);

export const BrandTitle = () => (
  <h1 className="text-[28px] font-bold leading-tight tracking-tight">
    NICS Trading <span className="text-amber-400">Ecosystem</span>
  </h1>
);

export const Splash = ({ tagline, markets }: { tagline: string; markets: string }) => (
  <BrandBackground>
    <main
      className="flex min-h-screen flex-col items-center justify-center px-8 text-center"
      style={{ paddingTop: "var(--safe-area-inset-top, env(safe-area-inset-top, 0px))" }}
    >
      <div className="animate-in fade-in zoom-in-95 duration-700">
        <BrandLogo size={112} />
      </div>
      <div className="mt-7 animate-in fade-in slide-in-from-bottom-2 duration-700">
        <BrandTitle />
        <p className="mt-3 text-[15px] text-slate-300">{tagline}</p>
        <p className="mt-2 text-xs tracking-wide text-slate-500">{markets}</p>
      </div>
      <div className="mt-12 h-1 w-40 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/3 animate-[nicsload_1.1s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-amber-300 to-orange-500" />
      </div>
      <style>{"@keyframes nicsload{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}"}</style>
    </main>
  </BrandBackground>
);
