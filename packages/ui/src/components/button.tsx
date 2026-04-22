import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  PropsWithChildren,
} from "react";
import { cn } from "../lib/cn";

type SharedProps = {
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "icon";
};

type NativeButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> &
    SharedProps & {
      href?: never;
    }
>;

type AnchorButtonProps = PropsWithChildren<
  AnchorHTMLAttributes<HTMLAnchorElement> &
    SharedProps & {
      href: string;
    }
>;

type ButtonProps = NativeButtonProps | AnchorButtonProps;

export function Button({
  children,
  className,
  variant = "primary",
  size = "default",
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center rounded-full text-sm font-semibold transition-[transform,box-shadow,background-color,color,border-color,filter] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-[0.99]",
    size === "default" && "px-4 py-2",
    size === "icon" && "h-11 w-11 p-0",
    variant === "primary" &&
      "border-0 bg-[var(--accent-strong)] shadow-[0_18px_40px_rgba(37,99,235,0.28)] hover:bg-[var(--accent-hover)] hover:shadow-[0_24px_56px_rgba(37,99,235,0.38)] hover:brightness-110",
    variant === "secondary" &&
      "border border-[var(--border-strong)] bg-[var(--surface-0)] text-[var(--text-main)] shadow-[0_10px_24px_rgba(17,24,39,0.04)] hover:border-[var(--secondary-hover-border)] hover:bg-[var(--secondary-hover-bg)] hover:text-[var(--secondary-hover-text)] hover:shadow-[0_16px_32px_rgba(17,24,39,0.12)]",
    variant === "ghost" &&
      "border border-transparent bg-transparent text-[var(--text-muted)] hover:border-[var(--border-soft)] hover:bg-[var(--accent-soft)] hover:text-[var(--text-main)]",
    className,
  );

  if ("href" in props && typeof props.href === "string") {
    const linkProps = props as AnchorButtonProps;
    const style =
      variant === "primary"
        ? { color: "var(--accent-contrast)", ...linkProps.style }
        : linkProps.style;

    return (
      <a className={classes} {...linkProps} style={style}>
        {children}
      </a>
    );
  }

  const buttonProps = props as NativeButtonProps;
  const style =
    variant === "primary"
      ? { color: "var(--accent-contrast)", ...buttonProps.style }
      : buttonProps.style;

  return (
    <button className={classes} {...buttonProps} style={style}>
      {children}
    </button>
  );
}
