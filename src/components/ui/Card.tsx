import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "sm" | "md" | "lg";
}

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
}

const paddingStyles = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  children,
  padding = "md",
  className = "",
  style,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-xl border ${paddingStyles[padding]} ${className}`}
      style={{
        background: "var(--background)",
        borderColor: "var(--border)",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description,
  className = "",
  ...props
}: CardHeaderProps) {
  return (
    <div
      className={`mb-4 pb-4 border-b ${className}`}
      style={{ borderColor: "var(--border)" }}
      {...props}
    >
      <h3
        className="text-sm font-medium"
        style={{ color: "var(--foreground)" }}
      >
        {title}
      </h3>
      {description && (
        <p
          className="text-xs mt-0.5"
          style={{ color: "var(--muted-foreground)" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function CardBody({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`mt-4 pt-4 border-t flex items-center justify-end gap-2 ${className}`}
      style={{ borderColor: "var(--border)" }}
      {...props}
    >
      {children}
    </div>
  );
}