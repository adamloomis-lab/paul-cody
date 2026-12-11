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

export default function Footer() {
  return (
    <footer className="bg-[#0b0907] border-t border-white/5">
      <div className="container py-14 md:py-16">
        <div className="flex flex-col items-center text-center gap-8">
          <img src={images.logo} width={600} height={264} alt="Paul Cody and The Erie Riders" className="h-20 md:h-24 w-auto" />

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/" className="text-white/70 hover:text-[#d9653f] text-base uppercase tracking-wider font-[family-name:var(--font-display)] transition-colors">
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/70 hover:text-[#d9653f] text-base uppercase tracking-wider font-[family-name:var(--font-display)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            {socials.map(({ url, label, Icon }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/70 hover:text-[#d9653f] transition-colors"
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>

          <a href={`mailto:${site.email}`} className="text-white/60 hover:text-[#d9653f] transition-colors">
            {site.email}
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col items-center gap-2 text-center">
          <p className="text-white/60 text-sm font-[family-name:var(--font-display)] uppercase tracking-wider">
            © 2026 Paul Cody. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-3 text-xs text-white/60">
            <Link href="/privacy" className="inline-block px-1 py-2 hover:text-white/80 transition-colors">Privacy</Link>
            <Link href="/terms" className="inline-block px-1 py-2 hover:text-white/80 transition-colors">Terms</Link>
            <Link href="/accessibility" className="inline-block px-1 py-2 hover:text-white/80 transition-colors">Accessibility</Link>
          </div>
          <p className="text-white/60 text-xs mt-1">
            Website by{" "}
            <a
              href="https://adamloomismarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 text-white/70 underline underline-offset-2 hover:text-[#d9653f] transition-colors"
            >
              Adam Loomis Marketing
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
