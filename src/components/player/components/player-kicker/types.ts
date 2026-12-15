import type { BoxProps, ElementProps } from "@mantine/core";
import type { ReactNode } from "react";

export type PlayerKickerInput = ElementProps<"div"> &
  Omit<BoxProps, "children"> & {
    /** Content of the kicker */
    children?: ReactNode;
  };
