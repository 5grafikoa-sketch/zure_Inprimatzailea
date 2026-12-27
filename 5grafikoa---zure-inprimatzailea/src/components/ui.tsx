import type { ReactNode } from "react";
import { arrows } from "../assets";
import { cn } from "../utils/cn";

export type Tone = "brand" | "pale" | "yellow" | "olive" | "teal" | "ghost" | "blue" | "rust" | "red";

const buttonTones: Record<Tone, string> = {
  brand: "bg-brand text-white hover:bg-brand-yellow hover:text-ink",
  pale: "bg-brand-yellow text-ink hover:bg-brand hover:text-white",
  yellow: "border border-brand-yellow bg-white text-brand-lime hover:bg-brand-yellow hover:text-ink",
  olive: "border border-brand-olive/50 bg-white text-brand-olive hover:bg-brand-olive hover:text-white",
  teal: "border border-brand-teal/50 bg-white text-brand-teal hover:bg-brand-teal hover:text-white",
  ghost: "border border-brand/50 bg-white text-brand hover:bg-brand hover:text-white",
  blue: "border border-brand-blue/50 bg-white text-brand-blue hover:bg-brand-blue hover:text-white",
  rust: "border border-brand-rust/40 bg-white text-brand-rust hover:bg-brand-rust hover:text-white",
  red: "bg-brand-red text-white hover:bg-brand-rust",
};

export const toneText: Record<Tone, string> = {
  brand: "text-brand",
  pale: "text-brand",
  yellow: "text-brand-lime",
  olive: "text-brand-olive",
  teal: "text-brand-teal",
  ghost: "text-brand",
  blue: "text-brand-blue",
  rust: "text-brand-rust",
  red: "text-brand-red",
};

export const btn = (tone: Tone = "brand", className?: string) =>
  cn(
    "inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-[10px] px-5 py-2 text-center text-[15px] font-medium leading-tight transition-colors disabled:cursor-wait disabled:opacity-60",
    buttonTones[tone],
    className,
  );

export function Arrow({ name, className }: { name: keyof typeof arrows; className?: string }) {
  return (
    <img
      src={arrows[name]}
      alt=""
      aria-hidden="true"
      className={cn("pointer-events-none select-none", name === "long" ? "h-24 w-auto" : "h-auto w-[84px]", className)}
    />
  );
}

/** Titres bilingues centrés, comme sur 5grafikoa.com */
export function SectionTitle({
  title,
  eu,
  sub,
  as: Tag = "h2",
  className,
}: {
  title: ReactNode;
  eu?: ReactNode;
  sub?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("text-center", className)}>
      <Tag className="text-balance text-[26px] font-medium md:text-[30px]">
        {title}
        {eu && (
          <em lang="eu" className="block italic text-brand-olive">
            {eu}
          </em>
        )}
      </Tag>
      {sub && <p className="mx-auto mt-2 max-w-3xl text-balance font-display text-[17px] text-title md:text-xl">{sub}</p>}
    </div>
  );
}

export function PageIntro({
  title,
  eu,
  sub,
  arrow = "sageDL",
  children,
}: {
  title: ReactNode;
  eu: string;
  sub?: ReactNode;
  arrow?: keyof typeof arrows;
  children?: ReactNode;
}) {
  return (
    <section className="container-site pt-6 md:pt-8">
      <Arrow name={arrow} className="mx-auto mb-3 w-[72px]" />
      <SectionTitle as="h1" title={title} eu={eu} sub={sub} />
      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}

export function CheckList({ items, className }: { items: readonly ReactNode[]; className?: string }) {
  return (
    <ul className={cn("space-y-1", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span aria-hidden="true" className="font-bold text-brand-olive">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full bg-brand-pale/50 px-2.5 py-0.5 text-[12px] font-medium text-brand", className)}>
      {children}
    </span>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ChevronIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const MenuIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke} aria-hidden="true">
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);
export const CloseIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" {...stroke} aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
export const LockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" {...stroke} aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
export const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" {...stroke} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const SparkIcon = () => (
  <svg viewBox="0 0 24 24" className="inline h-4 w-4 shrink-0" {...stroke} aria-hidden="true">
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
  </svg>
);
export const UploadIcon = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8" {...stroke} aria-hidden="true">
    <path d="M12 16V4m0 0 4 4m-4-4-4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
  </svg>
);
