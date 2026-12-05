import Link from "next/link";

type Props = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "header" | "turquoise" | "unstyled";
  onActivate?: () => void;
};

export function LeadAssessmentTrigger({
  children,
  className = "",
  variant = "primary",
  onActivate,
}: Props) {
  const base =
    variant === "unstyled"
      ? ""
      : variant === "header"
        ? "kgp-header__cta-secondary"
        : variant === "secondary"
          ? "kgp-hero__btn-secondary"
          : variant === "turquoise"
            ? "rounded-lg bg-turquoise px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-turquoise-dark"
            : "btn-default btn-highlighted";

  return (
    <Link href="/contact#quote" className={`${base} ${className}`.trim()} onClick={onActivate}>
      {children}
    </Link>
  );
}
