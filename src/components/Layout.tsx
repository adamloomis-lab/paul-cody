import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieNotice from "@/components/CookieNotice";
import MobileActionBar from "@/components/MobileActionBar";
import StickyBookCta from "@/components/StickyBookCta";

// Shared chrome for every routed page: the beam, the wall, the sill.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="wall min-h-screen flex flex-col pb-[5.5rem] lg:pb-0">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-[var(--color-paper)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-ink)]">Skip to content</a>
      <Header />
      <main id="main-content" className="flex-1 pt-[4.5rem] md:pt-[5.5rem] overflow-x-clip">{children}</main>
      <Footer />
      <CookieNotice />
      <MobileActionBar />
      <StickyBookCta />
    </div>
  );
}
