import Link from "next/link";
import type { ComponentProps } from "react";

type Variant =
  | "primary"
  | "outline"
  | "whatsapp"
  | "onTeal"
  | "outlineOnTeal";

type Base = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonNative = Base &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

type LinkNative = Base &
  Omit<ComponentProps<typeof Link>, "className" | "children" | "href"> & {
    href: string;
  };

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-orange text-white shadow-soft hover:shadow-soft-md hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  outline:
    "border border-[#0EA5E9] text-[#0EA5E9] bg-white hover:bg-sky-50 shadow-soft hover:-translate-y-0.5 hover:shadow-soft-md active:translate-y-0",
  whatsapp:
    "bg-[#25D366] text-white hover:bg-[#1ebe57] shadow-soft hover:-translate-y-0.5 active:translate-y-0",
  onTeal:
    "bg-white text-[#0D9488] shadow-soft hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  outlineOnTeal:
    "border-2 border-white text-white bg-transparent hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
};

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 ease-[cubic-bezier(0.21,0.47,0.32,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]";

/** A soft light sheen that sweeps across the button on hover. */
const sheen =
  "before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-700 before:ease-out hover:before:translate-x-full";

export function GradientButton(props: ButtonNative | LinkNative) {
  const { children, className = "", variant = "primary" } = props;
  const styles = `${base} ${sheen} ${variants[variant]} ${className}`;
  const inner = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={styles} {...rest}>
        {inner}
      </Link>
    );
  }

  const { type = "button", ...rest } = props as ButtonNative;
  return (
    <button type={type} className={styles} {...rest}>
      {inner}
    </button>
  );
}
