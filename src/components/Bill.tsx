import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Degrees the sheet hangs off level. */
  tilt?: number;
  /** Stagger position: each step delays the slap by 70ms. */
  i?: number;
  /** Hangs from a single nail and sways slightly at rest. */
  one?: boolean;
  /** Prints the double rule inside the sheet. */
  ruled?: boolean;
  /** Paper stock. */
  stock?: "paper" | "deep" | "news";
  /**
   * Slap on as soon as the page mounts instead of waiting to scroll into view.
   * Use it for anything that is the whole point of a page (the show list), so
   * it can never be left invisible by an observer that did not fire.
   */
  mount?: boolean;
  as?: "div" | "article" | "a" | "li" | "section" | "figure";
  className?: string;
  style?: CSSProperties;
  [attr: string]: unknown;
};

// A sheet of paper nailed to the wall. It is plain, visible HTML until the
// browser confirms it is below the fold; only then is it held back and slapped
// on when scrolled to. Without JavaScript every bill is simply there.
export default function Bill({
  children, tilt = 0, i = 0, one, ruled, stock = "paper", mount, as = "div", className = "", style, ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"static" | "pending" | "posted">(mount ? "posted" : "static");

  useEffect(() => {
    if (mount) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
      setState("posted");
      return;
    }
    setState("pending");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("posted");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mount]);

  const cls = [
    "bill",
    stock === "deep" ? "bill--deep" : stock === "news" ? "bill--news" : "",
    one ? "bill--one" : "",
    ruled ? "bill--ruled" : "",
    state === "pending" ? "bill--pending" : state === "posted" ? "bill--posted" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return createElement(
    as,
    { ref, className: cls, style: { "--tilt": `${tilt}deg`, "--i": i, ...style } as CSSProperties, ...rest },
    children,
  );
}

/** A little arrow for "go on" links, drawn like a printer's fist would point. */
export function Arrow({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.4} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="square" d="M3 12h17m-6-6 6 6-6 6" />
    </svg>
  );
}
