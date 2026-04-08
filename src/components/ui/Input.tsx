import { InputHTMLAttributes, forwardRef, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, disabled, className = "", style, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium"
            style={{ color: disabled ? "var(--muted-foreground)" : "var(--foreground)" }}
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={`h-9 w-full rounded-md border px-3 text-sm outline-none transition-colors ${className}`}
          style={{
            background: disabled ? "var(--muted)" : "var(--background)",
            borderColor: error ? "#f87171" : "var(--border)",
            color: "var(--foreground)",
            cursor: disabled ? "not-allowed" : "text",
            opacity: disabled ? 0.7 : 1,
            boxShadow: "none",
            ...style,
          }}
          onFocus={(e) => {
            if (!disabled && !error) {
              e.currentTarget.style.borderColor = "var(--foreground)";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,0,0.06)";
            }
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error ? "#f87171" : "var(--border)";
            e.currentTarget.style.boxShadow = "none";
            props.onBlur?.(e);
          }}
          {...props}
        />

        {(error || hint) && (
          <p
            className="text-xs"
            style={{ color: error ? "#ef4444" : "var(--muted-foreground)" }}
          >
            {error ?? hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";