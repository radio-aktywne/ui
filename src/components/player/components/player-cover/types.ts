import type { BoxProps, ElementProps } from "@mantine/core";
import type { ReactNode } from "react";

export type PlayerCoverInput = ElementProps<"div"> &
  Omit<BoxProps, "children"> & {
    /** Content filling the cover */
    children?: ReactNode;
  };
