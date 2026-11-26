import type { ButtonSize, ButtonVariant } from "@/types/ui";

export const buttonVariantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover focus-visible:ring-ring",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-midnight-navy focus-visible:ring-ring",
  ghost:
    "bg-transparent text-foreground hover:bg-background-muted focus-visible:ring-ring",
  outline:
    "border border-border-strong bg-transparent text-foreground hover:border-teal hover:text-teal focus-visible:ring-ring",
  inverse:
    "bg-ivory text-midnight-navy hover:bg-white focus-visible:ring-bright-teal",
};

export const buttonSizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4 text-sm tracking-wide",
  md: "min-h-11 px-5 text-body tracking-wide",
  lg: "min-h-12 px-7 text-body tracking-wide",
};

export const buttonBaseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-heading font-medium transition-[color,background-color,border-color,transform] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";
