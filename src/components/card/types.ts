import type {
  BoxProps,
  MantineColor,
  MantineSize,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType, ReactNode } from "react";

export type BaseCardInput = Omit<BoxProps, "children"> & {
  /** Control next to the content */
  action?: ReactNode;

  /** Content below the title */
  children?: ReactNode;

  /** Color of the card */
  color?: MantineColor;

  /** Cover of the card */
  cover?: ReactNode;

  /** Label above the title */
  kicker?: ReactNode;

  /** Direction in which the parts are laid out */
  orientation?: "horizontal" | "vertical";

  /** Size of the title */
  size?: MantineSize;

  /** Title of the card */
  title: ReactNode;
};

export type CardInput<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, BaseCardInput>;
