import { useState } from "react";
import { Link, useLocation } from "wouter";
import { images } from "@/data/images";
import { site, NAV_LINKS } from "@/data/site";
import { FacebookIcon, InstagramIcon, YouTubeIcon, TikTokIcon } from "@/components/icons";
import MobileMenu from "@/components/MobileMenu";

const socials = [
  { url: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { url: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { url: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  { url: site.social.tiktok, label: "TikTok", Icon: TikTokIcon },
];

// The beam across the top of the wall: logo, the pages, the socials.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="beam fixed top-0 left-0 right-0 z-50 border-b border-black shadow-[0_6px_18px_rgba(0,0,0,0.55)]">
      <div className="container flex items-center justify-between gap-6 py-2">
        <Link href="/" aria-label="Paul Cody and The Erie Riders, home" className="flex items-center shrink-0 transition-[scale] duration-200 hover:scale-[1.04] active:scale-[0.98]">
          <img src={images.logo} width={600} height={264} alt="Paul Cody and The Erie Riders" className="h-14 md:h-[4.5rem] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          {socials.map(({ url, label, Icon }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="icon-link">
              <Icon className="w-[22px] h-[22px]" />
            </a>
          ))}
        </div>

        <button
          type="button"
          className="lg:hidden icon-link"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2.4} viewBox="0 0 24 24">
            <path strokeLinecap="square" d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} location={location} />
    </header>
  );
}
