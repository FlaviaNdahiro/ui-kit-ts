import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

export type AlertType = "info" | "success" | "warning" | "error";

interface AlertBaseProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional alert heading. */
  title?: string;
  /** Alert content. */
  children: ReactNode;
}

export type AlertProps =
  | (AlertBaseProps & {
      type: "info" | "success" | "warning";
      onClose?: () => void;
      onRetry?: never;
    })
  | (AlertBaseProps & {
      type: "error";
      onRetry?: () => void;
      onClose?: () => void;
    });

const alertStyles = {
  info: "border-blue-200 bg-blue-50 text-blue-900",
  success: "border-green-200 bg-green-50 text-green-900",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
  error: "border-red-200 bg-red-50 text-red-900",
} satisfies Record<AlertType, string>;

function Alert({
  type,
  title,
  children,
  onClose,
  onRetry,
  className,
  ...props
}: AlertProps) {
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={clsx(
        "rounded-lg border p-4",
        alertStyles[type],
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          {title && <h3 className="mb-1 font-semibold">{title}</h3>}
          <div className="text-sm">{children}</div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close alert"
            className="rounded px-2 py-1 font-semibold hover:bg-black/5"
          >
            ×
          </button>
        )}
      </div>

      {type === "error" && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded bg-red-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export default Alert;
