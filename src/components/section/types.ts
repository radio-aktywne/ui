import type { BoxProps, ElementProps } from "@mantine/core";
import type { ReactNode } from "react";

export type SectionInput = ElementProps<"section"> &
  Omit<BoxProps, "children"> & {
    /** Content of the section */
    children?: ReactNode;
  };
