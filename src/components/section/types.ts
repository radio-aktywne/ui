import type { BoxProps } from "@mantine/core";
import type { ReactNode } from "react";

export type SectionInput = Omit<BoxProps, "children"> & {
  /** Content of the section */
  children?: ReactNode;
};
