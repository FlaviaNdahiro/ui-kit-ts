import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

export interface PanelProps extends HTMLAttributes<HTMLElement> {
  /** Heading displayed at the top of the panel. */
  title: string;
  /** Content displayed inside the panel. */
  children: ReactNode;
}

function Panel({
  title,
  children,
  className,
  ...props
}: PanelProps) {
  return (
    <section
      className={clsx("rounded-xl border border-slate-200 bg-white p-5 shadow-sm", className)}
      {...props}
    >
      <h2 className="mb-4 text-lg font-semibold text-slate-900">{title}</h2>
      <div className="text-slate-700">{children}</div>
    </section>
  );
}

export default Panel;
