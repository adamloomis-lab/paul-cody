import { useEffect, useState } from "react";
import { Link } from "wouter";

const KEY = "cookie-consent";

export default function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (!localStorage.getItem(KEY)) setShow(true);
      } catch {
        /* private mode — just show */
        setShow(true);
      }
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  const respond = (choice: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="bill bill--bare !bg-none !fixed bottom-0 inset-x-0 z-[90] border-t-2 border-[var(--color-ink)] !shadow-[0_-6px_24px_rgba(0,0,0,0.6)]"
    >
      <div className="container py-2 flex items-center gap-3 justify-between">
        <p className="text-xs sm:text-sm leading-snug">
          This site uses cookies. We never sell your data.{" "}
          <Link href="/privacy" className="ink-link font-semibold inline-block py-1">Privacy Policy</Link>.
        </p>
        <div className="flex shrink-0 gap-2 sm:gap-3">
          <button type="button" onClick={() => respond("declined")} className="btn btn--sm">
            No thanks
          </button>
          <button type="button" onClick={() => respond("accepted")} className="btn btn--sm btn--rust">
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
