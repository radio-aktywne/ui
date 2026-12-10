import type { BoxProps } from "@mantine/core";
import type { ReactNode } from "react";

export type PosterInput = Omit<BoxProps, "children"> & {
  /** Content of the poster */
  children?: ReactNode;

  /** Cover of the poster */
  cover?: ReactNode;
};
