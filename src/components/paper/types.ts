import type {
  MantineColor,
  PaperProps as MantinePaperProps,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType } from "react";

export type BasePaperInput = MantinePaperProps & {
  /** Color of the paper */
  color?: MantineColor;
};

export type PaperInput<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, BasePaperInput>;
