import type { MenuProps as MantineMenuProps } from "@mantine/core";
import type { ReactNode } from "react";

export type NavMenuInput = Omit<MantineMenuProps, "children"> & {
  /** Items of the menu */
  children?: ReactNode;

  /** Label of the link opening the menu */
  label: ReactNode;
};
