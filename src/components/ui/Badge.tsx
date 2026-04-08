import { HTMLAttributes } from "react";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  default: {
    background: "var(--muted)",
    color: "var(--muted-foreground)",
    border: "1px solid var(--border)",
  },
  success: {
    background: "#f0fdf4",
    color: "#166534",
    border: "1px solid #bbf7d0",
  },
  warning: {
    background: "#fffbeb",
    color: "#92400e",
    border: "1px solid #fde68a",
  },
  danger: {
    background: "#fff1f2",
    color: "#9f1239",
    border: "1px solid #fecdd3",
  },
  info: {
    background: "#eff6ff",
    color: "#1e40af",
    border: "1px solid #bfdbfe",
  },
};

export function Badge({
  variant = "default",
  children,
  className = "",
  style,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}
      style={{ ...variantStyles[variant], ...style }}
      {...props}
    >
      {children}
    </span>
  );
}