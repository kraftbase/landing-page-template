import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "@/lib/utils";

declare const __typeError: unique symbol;
type TypeError<Msg extends string> = { readonly [__typeError]: Msg };

type Props = useRender.ComponentProps<"section"> &
  (
    | { fullWidth: true; innerClassName?: string }
    | {
        fullWidth?: false;
        /** @deprecated `innerClassName` requires `fullWidth={true}` */
        innerClassName?: TypeError<"'innerClassName' can only be used when fullWidth={true}">;
      }
  ) & {
    /**
     * Removes the max-width constraint while keeping horizontal padding.
     * Useful for edge-to-edge layouts that still need gutters.
     */
    unconstrained?: boolean;
  };

function Container({
  className,
  render,
  fullWidth = false,
  unconstrained = false,
  innerClassName,
  children,
  ...props
}: Props) {
  const contentClassName = cn(
    "w-full mx-auto px-4 md:px-8",
    !unconstrained && "max-w-[var(--container-max-width)]",
    innerClassName,
  );

  const wrappedChildren = fullWidth ? (
    <div className={contentClassName}>{children}</div>
  ) : (
    children
  );

  return useRender({
    defaultTagName: "section",
    props: mergeProps<"section">(
      {
        className: fullWidth
          ? cn("w-full", className)
          : cn(contentClassName, className),
      },

      props,
      { children: wrappedChildren },
    ),
    render,
    state: {
      slot: "container",
    },
  });
}

export default Container;
