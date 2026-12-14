import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";

export interface TabsListProps extends ComponentProps<"div"> {
  /** Accessible name describing the tab list. */
  label?: string;
  /** Tab buttons displayed in the list. */
  children: ReactNode;
}

export function TabsList({
  label = "Tabs",
  className,
  children,
  ...props
}: TabsListProps) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={clsx(
        "inline-flex gap-1 rounded-lg bg-slate-100 p-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default TabsList;
