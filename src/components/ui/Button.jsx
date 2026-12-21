import { ArrowUpRight } from "lucide-react";

const styles = {
  primary:
    "bg-brown text-cream hover:bg-ink shadow-[0_10px_30px_-12px_var(--brand-brown)] hover:shadow-[0_14px_34px_-12px_var(--brand-ink)]",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream",
  light: "bg-cream text-ink hover:bg-paper",
};

export default function Button({ href, children, variant = "primary", icon = true, className = "", ...props }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      )}
    </a>
  );
}
