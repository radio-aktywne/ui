import type { BoxProps, ElementProps } from "@mantine/core";
import type { ReactNode } from "react";

export type PlayerIndicatorInput = ElementProps<"div"> &
  Omit<BoxProps, "children"> & {
    /** Icon of the indicator */
    children?: ReactNode;

    /** Whether the indicator is disabled */
    disabled?: boolean;
  };
