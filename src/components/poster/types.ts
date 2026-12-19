import type { BoxProps, ElementProps } from "@mantine/core";
import type { ReactNode } from "react";

export type PosterInput = ElementProps<"div"> &
  Omit<BoxProps, "children"> & {
    /** Content of the poster */
    children?: ReactNode;

    /** Cover of the poster */
    cover?: ReactNode;

    /** Size of the cover */
    size?: "lg" | "sm";
  };
