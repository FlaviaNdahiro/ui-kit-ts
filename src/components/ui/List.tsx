import type { ComponentProps, ReactNode } from "react";
import clsx from "clsx";

export interface ListProps<T> extends Omit<ComponentProps<"ul">, "children"> {
  /** Items displayed in the list. */
  items: readonly T[];
  /** Returns a unique key for each item. */
  getKey: (item: T, index: number) => string | number;
  /** Renders each item. */
  renderItem: (item: T, index: number) => ReactNode;
  /** Message displayed when the list is empty. */
  emptyMessage?: ReactNode;
  /** Optional class name for each list item. */
  itemClassName?: string;
}

export function List<T>({
  items,
  getKey,
  renderItem,
  emptyMessage = "No items to display.",
  itemClassName,
  className,
  ...props
}: ListProps<T>) {
  return (
    <ul className={clsx("space-y-2", className)} {...props}>
      {items.length === 0 ? (
        <li>{emptyMessage}</li>
      ) : (
        items.map((item, index) => (
          <li key={getKey(item, index)} className={itemClassName}>
            {renderItem(item, index)}
          </li>
        ))
      )}
    </ul>
  );
}

export default List;
