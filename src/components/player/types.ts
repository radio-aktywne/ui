import type { BoxProps, ElementProps, MantineColor } from "@mantine/core";
import type { ReactNode } from "react";

export type PlayerInput = ElementProps<"div", "color"> &
  Omit<BoxProps, "children"> & {
    /** Parts of the player */
    children?: ReactNode;

    /** Color of the player */
    color?: MantineColor;
  };
