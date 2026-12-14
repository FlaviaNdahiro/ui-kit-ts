import type { HTMLAttributes } from "react";
import clsx from "clsx";

export interface MemberCountProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Number of matching team members. */
  count: number;
}

function MemberCount({ count, className, ...props }: MemberCountProps) {
  return (
    <p
      className={clsx("text-sm font-medium text-slate-600", className)}
      aria-live="polite"
      {...props}
    >
      Showing {count} {count === 1 ? "team member" : "team members"}
    </p>
  );
}

export default MemberCount;
