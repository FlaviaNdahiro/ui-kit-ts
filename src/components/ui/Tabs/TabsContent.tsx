import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";
import { useTabsContext } from "./TabsContext";

export interface TabsContentProps extends ComponentProps<"div"> {
  /** Value matching the associated TabsTrigger. */
  value: string;
  /** Content displayed when this tab is selected. */
  children: ReactNode;
}

export function TabsContent({
  value,
  className,
  children,
  ...props
}: TabsContentProps) {
  const { value: selectedValue } = useTabsContext();

  if (selectedValue !== value) {
    return null;
  }

  return (
    <div
      role="tabpanel"
      id={`panel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      className={clsx("rounded-lg outline-none", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export default TabsContent;
