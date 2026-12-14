import type { HTMLAttributes } from "react";
import clsx from "clsx";

export type StatusVariant = "online" | "offline" | "busy";
export type StatusBadgeSize = "sm" | "md";

export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Availability status displayed by the badge. */
  status: StatusVariant;
  /** Controls the badge size. */
  size?: StatusBadgeSize;
}

const statusStyles = {
  online: "bg-green-100 text-green-800",
  offline: "bg-slate-100 text-slate-700",
  busy: "bg-amber-100 text-amber-800",
} satisfies Record<StatusVariant, string>;

const sizeStyles = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
} satisfies Record<StatusBadgeSize, string>;

function StatusBadge({
  status,
  size = "md",
  className,
  ...props
}: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full font-medium",
        statusStyles[status],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      <span
        className="h-2 w-2 rounded-full bg-current"
        aria-hidden="true"
      />
      <span className="capitalize">{status}</span>
    </span>
  );
}

export default StatusBadge;
