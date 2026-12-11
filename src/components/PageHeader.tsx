// Interior-page title: lettering painted straight onto the boards.
export default function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="container pt-12 pb-10 md:pt-20 md:pb-14">
      {eyebrow && <p className="label text-[var(--color-amber)] mb-3">{eyebrow}</p>}
      <h1 className="slab painted text-[clamp(2.6rem,7.4vw,6.25rem)] max-w-[14ch]">{title}</h1>
      {subtitle && <p className="painted text-lg md:text-xl mt-5 max-w-xl text-[var(--color-cream)]/90">{subtitle}</p>}
    </div>
  );
}
