import type { InputHTMLAttributes } from "react";
import clsx from "clsx";

export interface SearchBarProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> {
  /** Current search text. */
  searchTerm: string;
  /** Called whenever the search text changes. */
  onSearchChange: (value: string) => void;
}

function SearchBar({
  searchTerm,
  onSearchChange,
  className,
  id = "member-search",
  ...props
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        Search team members
      </label>

      <input
        {...props}
        id={id}
        type="search"
        placeholder="Search by name, role, or email..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        className={clsx(
          "w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100",
          className
        )}
      />
    </div>
  );
}

export default SearchBar;
