import type { HTMLAttributes } from "react";
import clsx from "clsx";
import MemberCard from "./MemberCard";
import type { StatusVariant } from "./StatusBadge";

export interface TeamMember {
  /** Unique team member identifier. */
  id: number;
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

export interface MemberGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Team members displayed in the grid. */
  members: TeamMember[];
}

function MemberGrid({ members, className, ...props }: MemberGridProps) {
  if (members.length === 0) {
    return (
      <p className="rounded-lg bg-slate-100 p-4 text-center text-slate-600">
        No team members found.
      </p>
    );
  }

  return (
    <div
      className={clsx("grid grid-cols-1 gap-4 md:grid-cols-2", className)}
      {...props}
    >

      {members.map((member) => (
        <MemberCard key={member.id} memberId={member.id} {...member} />
      ))}
    </div>
  );
}

export default MemberGrid;
