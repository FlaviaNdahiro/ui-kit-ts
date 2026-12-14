import { useId, type ComponentProps } from "react";
import clsx from "clsx";

export interface SelectProps<T>
  extends Omit<ComponentProps<"select">, "value" | "onChange"> {
  /** Label displayed above the select field. */
  label: string;
  /** Available options. */
  options: readonly T[];
  /** Currently selected option. */
  value: T;
  /** Called with the selected option. */
  onChange: (value: T) => void;
  /** Returns the text displayed for an option. */
  getLabel: (option: T) => string;
  /** Returns a unique key for an option. */
  getKey: (option: T) => string | number;
}

export function Select<T>({
  label,
  options,
  value,
  onChange,
  getLabel,
  getKey,
  id,
  className,
  ...rest
}: SelectProps<T>) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className={clsx("space-y-1", className)}>
      <label
        htmlFor={selectId}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <select
        id={selectId}
        value={String(getKey(value))}
        onChange={(event) => {
          const selectedOption = options.find(
            (option) => String(getKey(option)) === event.target.value
          );

          if (selectedOption !== undefined) {
            onChange(selectedOption);
          }
        }}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        {...rest}
      >
        {options.map((option) => (
          <option key={getKey(option)} value={String(getKey(option))}>
            {getLabel(option)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
