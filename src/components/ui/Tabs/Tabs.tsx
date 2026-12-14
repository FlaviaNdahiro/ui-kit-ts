
import { useState, type ComponentProps } from "react";
import clsx from "clsx";
import { TabsContext } from "./TabsContext";

export interface TabsProps extends Omit<ComponentProps<"div">, "defaultValue"> {
  /** Initially selected tab. */
  defaultValue: string;
  /** Optional callback when the selected tab changes. */
  onValueChange?: (value: string) => void;
}

export function Tabs({
  defaultValue,
  onValueChange,
  className,
  children,
  ...props
}: TabsProps) {
  const [value, setValue] = useState(defaultValue);

  function handleValueChange(nextValue: string) {
    setValue(nextValue);
    onValueChange?.(nextValue);
  }

  return (
    <TabsContext.Provider
      value={{ value, onValueChange: handleValueChange }}
    >
      <div className={clsx("space-y-4", className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export default Tabs;
