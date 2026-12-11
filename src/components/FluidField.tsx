import type { ChangeEvent } from "react";
import type { LucideIcon } from "lucide-react";

// Shared "fluid" form controls for Paul Cody and The Erie Riders, tuned for the
// warm-dark form surface (#1c1813 card on #100d0a ink): floating-label fields
// with a center-out rust underline + focus glow, single-select icon cards, and
// the animated drawn-checkmark for the personalized thank-you state.

interface FloatFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  idPrefix?: string;
}

export function FloatField({
  name, label, value, onChange, type = "text", required, textarea, rows = 5, idPrefix = "f",
}: FloatFieldProps) {
  const id = `${idPrefix}-${name}`;
  const input =
    "peer w-full bg-transparent px-4 pt-6 pb-2 font-[family-name:var(--font-body)] text-[var(--color-ink)] text-lg placeholder-transparent outline-none";
  const labelCls =
    "pointer-events-none absolute left-4 top-4 origin-left font-[family-name:var(--font-body)] text-lg text-[var(--color-ink-soft)] transition-all duration-200 " +
    "peer-focus:top-1.5 peer-focus:text-xs peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-[var(--color-rust-deep)] " +
    "peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.12em] peer-[:not(:placeholder-shown)]:text-[var(--color-ink-soft)]";
  return (
    <div className="group relative border-2 border-[var(--color-ink)]/70 bg-[var(--color-newsprint)]/60 transition-colors duration-200 focus-within:border-[var(--color-rust-deep)] focus-within:bg-[var(--color-newsprint)]">
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required={required}
          placeholder=" "
          value={value}
          onChange={onChange}
          className={`${input} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          required={required}
          placeholder=" "
          value={value}
          onChange={onChange}
          className={input}
        />
      )}
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="ml-1 text-[var(--color-rust-deep)]">*</span>}
      </label>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-1 w-full -translate-x-1/2 scale-x-0 bg-[var(--color-rust-deep)] transition-transform duration-300 peer-focus:scale-x-100"
      />
    </div>
  );
}

export interface IconCardOption {
  value: string;
  label: string;
  Icon: LucideIcon;
}

interface IconCardSelectProps {
  legend: string;
  options: IconCardOption[];
  value: string;
  onChange: (value: string) => void;
}

// Single-select icon cards. Replaces a subject/inquiry-type dropdown with
// tappable cards (literal icon + label). The active card fills rust; the chosen
// value rides along in a hidden input so the Netlify payload is unchanged.
export function IconCardSelect({ legend, options, value, onChange }: IconCardSelectProps) {
  return (
    <fieldset>
      <legend className="label block mb-2">
        {legend}
      </legend>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {options.map(({ value: v, label, Icon }) => {
          const active = value === v;
          return (
            <button
              key={v}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(v)}
              className={`btn btn--sm !flex-col !gap-1.5 !py-3 !min-h-[76px] ${active ? "btn--rust" : "btn--blank"}`}
            >
              <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
              <span className="leading-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

// Animated drawn checkmark for the personalized thank-you state.
export function SuccessCheck() {
  return (
    <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden="true">
      <circle
        cx="26" cy="26" r="24" fill="none" stroke="#93361b" strokeWidth="3"
        strokeDasharray="151" strokeDashoffset="151"
        style={{ animation: "draw-check 0.6s ease forwards" }}
      />
      <path
        d="M15 27 l7 7 l15 -16" fill="none" stroke="#93361b" strokeWidth="4"
        strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="40" strokeDashoffset="40"
        style={{ animation: "draw-check 0.4s 0.5s ease forwards" }}
      />
    </svg>
  );
}
