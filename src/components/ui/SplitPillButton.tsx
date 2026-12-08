import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  variant?: "split" | "outline" | "dark";
  external?: boolean;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type ActionButtonProps = BaseProps & {
  href?: never;
  onClick: () => void;
  type?: "button" | "submit";
};

type SplitPillButtonProps = LinkButtonProps | ActionButtonProps;

export function SplitPillButton(props: SplitPillButtonProps) {
  const { children, variant = "split", external = false, className = "" } = props;
  const Icon = external ? ArrowUpRight : ArrowRight;

  const content =
    variant === "split" ? (
      <span className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft p-1 pr-1.5 transition-all duration-200 group-hover:border-accent group-hover:shadow-sm">
        <span className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-accent-strong">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-foreground shadow-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent-strong"
        >
          <Icon className="h-4 w-4" />
        </span>
      </span>
    ) : variant === "dark" ? (
      <span className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-white transition-all duration-200 group-hover:bg-accent-strong">
        <span>{children}</span>
        <Icon
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </span>
    ) : (
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition-all duration-200 group-hover:border-foreground group-hover:bg-surface">
        <span>{children}</span>
        <Icon
          aria-hidden="true"
          className="h-4 w-4 text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
        />
      </span>
    );

  const sharedClass = `group inline-flex min-h-[44px] items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`;

  if ("href" in props && props.href) {
    if (external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClass}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={props.href} className={sharedClass}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={sharedClass}
    >
      {content}
    </button>
  );
}
