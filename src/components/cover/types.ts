import type {
  BoxProps,
  MantineColor,
  MantineShadowsValues,
} from "@mantine/core";
import type { ReactNode } from "react";

export type CoverInput = Omit<BoxProps, "children"> & {
  /** Content filling the cover */
  children?: ReactNode;

  /** Color of the shadow */
  color?: MantineColor;

  /** Aspect ratio of the cover */
  ratio?: number;

  /** Size of the shadow */
  shadowSize?: keyof MantineShadowsValues;
};
