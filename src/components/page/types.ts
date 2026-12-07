import type { BoxProps, PolymorphicComponentProps } from "@mantine/core";
import type { ElementType, ReactNode } from "react";

export type BasePageInput = Omit<BoxProps, "children"> & {
  /** Header and panels of the page */
  children?: ReactNode;

  /** Columns of the grid */
  columns?: string;
};

export type PageInput<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, BasePageInput>;
