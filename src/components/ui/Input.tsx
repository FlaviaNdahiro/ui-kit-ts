import { useId, type ComponentProps } from "react";
import clsx from "clsx";

export type InputProps = Omit<ComponentProps<"input">, "size"> & {
  /** Visible label for the input. */
  label: string;
  /** Optional helper text displayed below the input. */
  hint?: string;
  /** Optional validation error message. */
  error?: string;
  /** Visually hides the label while keeping it accessible. */
  hideLabel?: boolean;
};

export function Input({
  label,
  hint,
  error,
  hideLabel = false,
  id,
  className,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  const describedBy =
    clsx(
      hint && `${inputId}-hint`,
      error && `${inputId}-error`
    ) || undefined;

  return (
    <div className={clsx("space-y-1", className)}>
      <label
        htmlFor={inputId}
        className={clsx(
          "block text-sm font-medium text-slate-700",
          hideLabel && "sr-only"
        )}
      >
        {label}
      </label>

      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        {...rest}
      />

      {hint && !error && (
        <p id={`${inputId}-hint`} className="text-sm text-slate-500">
          {hint}
        </p>
      )}

      {error && (
        <p id={`${inputId}-error`} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
