import type { HTMLAttributes } from "react";
import clsx from "clsx";
import StatusBadge, { type StatusVariant } from "./StatusBadge";

export interface MemberCardProps extends Omit<HTMLAttributes<HTMLElement>, "id"> {
  /** Unique team member identifier. */
  memberId?: number;
  /** Team member's full name. */
  name: string;
  /** Team member's job role. */
  role: string;
  /** Team member's email address. */
  email: string;
  /** Team member's availability. */
  status: StatusVariant;
  /** Avatar initials or displayed avatar text. */
  avatar: string;
}

function MemberCard({
  memberId,
  name,
  role,
  email,
  status,
  avatar,
  className,
  ...props
}: MemberCardProps) {
  return (
    <article
      data-member-id={memberId}
      className={clsx(
        "flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm",
        className
      )}
      {...props}
    >
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700"
        aria-hidden="true"
      >
        {avatar}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-slate-900">{name}</h3>
        <p className="text-sm text-slate-600">{role}</p>
        <p className="truncate text-sm text-slate-500">{email}</p>
        <div className="mt-2">
          <StatusBadge status={status} size="sm" />
        </div>
      </div>
    </article>
  );
}

export default MemberCard;