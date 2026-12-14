
import type { ComponentProps, KeyboardEvent } from "react";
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
  onKeyDown,
  ...props
}: TabsTriggerProps) {
  const { value: selectedValue, onValueChange } = useTabsContext();
  const isSelected = selectedValue === value;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);

    if (event.defaultPrevented) {
      return;
    }

    const supportedKeys = [
      "ArrowRight",
      "ArrowLeft",
      "Home",
      "End",
    ];

    if (!supportedKeys.includes(event.key)) {
      return;
    }

    event.preventDefault();

    const tabList = event.currentTarget.parentElement;

    if (!tabList) {
      return;
    }

    const tabs = Array.from(
      tabList.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    ).filter((tab) => !tab.disabled);

    const currentIndex = tabs.indexOf(event.currentTarget);

    if (currentIndex === -1 || tabs.length === 0) {
      return;
    }

    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % tabs.length;
        break;

      case "ArrowLeft":
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = tabs.length - 1;
        break;
    }

    const nextTab = tabs[nextIndex];

    nextTab?.focus();
    nextTab?.click();
  }

  return (
    <button
      {...props}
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

        if (!event.defaultPrevented) {
          onValueChange(value);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      {children}
    </button>
  );
}

export default TabsTrigger;
