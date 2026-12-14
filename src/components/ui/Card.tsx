import type {
  ComponentPropsWithoutRef,
  ElementType,
  ReactNode,
} from "react";
import clsx from "clsx";

export type CardPadding = "none" | "md" | "lg";

type CardOwnProps<E extends ElementType> = {
  /** HTML element or component used to render the card. */
  as?: E;
  /** Controls the card's internal spacing. */
  padding?: CardPadding;
  /** Content displayed inside the card. */
  children: ReactNode;
};

export type CardProps<E extends ElementType = "div"> =
  CardOwnProps<E> &
    Omit<ComponentPropsWithoutRef<E>, keyof CardOwnProps<E>>;

const PADDING = {
  none: "",
  md: "p-4",
  lg: "p-6",
} satisfies Record<CardPadding, string>;

export function Card<E extends ElementType = "div">({
  as,
  padding = "md",
  children,
  className,
  ...rest
}: CardProps<E>) {
  const Component = as ?? "div";

  return (
    <Component
      className={clsx(
        "rounded-xl border border-slate-200 bg-white shadow-sm",
        PADDING[padding],
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default Card;
