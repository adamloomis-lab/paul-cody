import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { CalendarCheck } from "lucide-react";

// Desktop only: a "Book the band" block that comes up once the visitor is past
// the first screen. Hidden on /contact. Phones use MobileActionBar instead.
export default function StickyBookCta() {
  const [show, setShow] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location]);

  if (location === "/contact") return null;

  return (
    <div
      className={`hidden lg:block fixed bottom-7 right-7 z-40 transition-[opacity,translate] duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <Link href="/contact" aria-hidden={!show} tabIndex={show ? 0 : -1} className="btn btn--rust">
        <CalendarCheck size={18} aria-hidden="true" /> Book the band
      </Link>
    </div>
  );
}
