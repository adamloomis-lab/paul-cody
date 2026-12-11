import { Link } from "wouter";
import { images } from "@/data/images";
import { site, NAV_LINKS } from "@/data/site";
import { FacebookIcon, InstagramIcon, YouTubeIcon, TikTokIcon } from "@/components/icons";

const socials = [
  { url: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { url: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { url: site.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  { url: site.social.tiktok, label: "TikTok", Icon: TikTokIcon },
];

// The sill at the foot of the wall.
export default function Footer() {
  return (
    <footer className="beam border-t border-black shadow-[0_-6px_18px_rgba(0,0,0,0.5)]">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-end">
          <div>
            <img src={images.logo} width={600} height={264} alt="Paul Cody and The Erie Riders" className="h-20 md:h-24 w-auto" />
            <p className="gothic painted mt-6 text-5xl md:text-6xl">See you at the show.</p>
          </div>

          <div className="md:justify-self-end md:text-right">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-0 md:justify-end">
              <Link href="/" className="nav-link">Home</Link>
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="nav-link">
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-1 md:justify-end -ml-2 md:ml-0 md:-mr-2">
              {socials.map(({ url, label, Icon }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="icon-link">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
            <a href={`mailto:${site.email}`} className="ink-link inline-block py-2 mt-2 text-[var(--color-cream)]">
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-cream)]/15 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-sm text-[var(--color-cream)]/75">
          <p>© 2026 Paul Cody. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 -ml-1 md:ml-0">
            <Link href="/privacy" className="ink-link inline-block px-1 py-2">Privacy</Link>
            <Link href="/terms" className="ink-link inline-block px-1 py-2">Terms</Link>
            <Link href="/accessibility" className="ink-link inline-block px-1 py-2">Accessibility</Link>
          </div>
          <p>
            Website by{" "}
            <a href="https://adamloomismarketing.com" target="_blank" rel="noopener noreferrer" className="ink-link inline-block py-2">
              Adam Loomis Marketing
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
