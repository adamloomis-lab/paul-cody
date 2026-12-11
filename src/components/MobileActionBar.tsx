import { Link, useLocation } from "wouter";
import { Music, CalendarCheck } from "lucide-react";

// Phone only: a plank along the bottom edge with the two things people came
// for. Hidden on /contact, where the booking form already is.
export default function MobileActionBar() {
  const [location] = useLocation();
  if (location === "/contact") return null;

  return (
    <nav
      aria-label="Quick actions"
      className="beam fixed inset-x-0 bottom-0 z-40 border-t border-black px-3 pt-2.5 lg:hidden shadow-[0_-6px_18px_rgba(0,0,0,0.55)]"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="flex gap-3 pr-1 pb-1">
        <Link href="/music" aria-label="Listen to Paul Cody" className="btn btn--outline flex-1">
          <Music size={18} aria-hidden="true" /> Listen
        </Link>
        <Link href="/contact" className="btn btn--rust flex-[1.4]">
          <CalendarCheck size={18} aria-hidden="true" /> Book the band
        </Link>
      </div>
    </nav>
  );
}
