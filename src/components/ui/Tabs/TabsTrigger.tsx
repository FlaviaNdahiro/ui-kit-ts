import type { ComponentProps } from "react";
import clsx from "clsx";
import { useTabsContext } from "./TabsContext";

export interface TabsTriggerProps extends ComponentProps<"button"> {
  /** Unique value identifying the tab. */
  value: string;
}

export function TabsTrigger({
  value,
  className,
  children,
  type = "button",
  onClick,
  ...props
}: TabsTriggerProps) {
  const { value: selectedValue, onValueChange } = useTabsContext();
  const isSelected = selectedValue === value;

  return (
    <button
      type={type}
      id={`tab-${value}`}
      role="tab"
      aria-selected={isSelected}
      aria-controls={`panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      className={clsx(
        "rounded-md px-4 py-2 text-sm font-medium transition-colors",
        isSelected
          ? "bg-white text-indigo-700 shadow-sm"
          : "text-slate-600 hover:text-slate-900",
        className
      )}
      onClick={(event) => {
        onClick?.(event);
        onValueChange(value);
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export default TabsTrigger;
