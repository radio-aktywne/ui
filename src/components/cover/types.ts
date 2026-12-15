import type {
  BoxProps,
  ElementProps,
  MantineColor,
  MantineShadowsValues,
} from "@mantine/core";
import type { ReactNode } from "react";

export type CoverInput = ElementProps<"div", "color"> &
  Omit<BoxProps, "children"> & {
    /** Content filling the cover */
    children?: ReactNode;

    /** Color of the cover */
    color?: MantineColor;

    /** Aspect ratio of the cover */
    ratio?: number;

    /** Size of the shadow */
    shadowSize?: keyof MantineShadowsValues;
  };
