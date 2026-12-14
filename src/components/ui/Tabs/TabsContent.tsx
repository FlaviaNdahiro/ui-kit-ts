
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
  const isSelected = selectedValue === value;

  return (
    <div
      {...props}
      role="tabpanel"
      id={`panel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      hidden={!isSelected}
      className={clsx("rounded-lg outline-none", className)}
    >
      {children}
    </div>
  );
}

export default TabsContent;
