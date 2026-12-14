import type { SelectHTMLAttributes } from "react";
import clsx from "clsx";

export type StatusFilterValue = "all" | "online" | "offline" | "busy";

export interface StatusFilterProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "value" | "onChange"> {
  /** Currently selected availability filter. */
  selectedStatus: StatusFilterValue;
  /** Called when the selected availability changes. */
  onStatusChange: (status: StatusFilterValue) => void;
}

const statuses = [
  "all",
  "online",
  "offline",
  "busy",
] as const satisfies readonly StatusFilterValue[];

function isStatusFilterValue(value: string): value is StatusFilterValue {
  return statuses.some((status) => status === value);
}

function StatusFilter({
  selectedStatus,
  onStatusChange,
  className,
  id = "status-filter",
  ...props
}: StatusFilterProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        Filter by status
      </label>

      <select
        {...props}
        id={id}
        value={selectedStatus}
        onChange={(event) => {
          const value = event.currentTarget.value;

          if (isStatusFilterValue(value)) {
            onStatusChange(value);
          }
        }}
        className={clsx(
          "rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100",
          className
        )}
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default StatusFilter;
