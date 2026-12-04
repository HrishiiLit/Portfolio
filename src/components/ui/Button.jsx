import Link from "next/link";
import ExternalLink from "./ExternalLink";
import { isExternalHref } from "@/lib/links";

const variants = {
  primary:
    "bg-accent text-on-accent border border-accent hover:bg-accent-strong hover:border-accent-strong hover:-translate-y-[1px] active:translate-y-0 shadow-[0_2px_12px_rgba(212,175,55,0.15)]",
  secondary:
    "bg-transparent text-ink border border-hairline-strong hover:border-accent-text hover:text-accent-text hover:-translate-y-[1px] active:translate-y-0",
  ghostInk:
    "bg-transparent text-on-ink border border-hairline-ink hover:border-accent-ink hover:text-accent-ink hover:-translate-y-[1px] active:translate-y-0",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  sm: "px-3.5 py-1.5 text-xs",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.12em] select-none cursor-pointer",
    "transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "active:scale-[0.97] active:duration-75",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (isExternalHref(href) || rest.target === "_blank") {
    return (
      <ExternalLink href={href} className={classes} showIcon={false} {...rest}>
        {children}
      </ExternalLink>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
