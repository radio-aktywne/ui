import type { GroupProps as MantineGroupProps } from "@mantine/core";
import type { ReactNode } from "react";

export type PagerInput = Omit<MantineGroupProps, "children" | "onChange"> & {
  /** Label between the buttons */
  label?: ReactNode;

  /** Label of the next button */
  nextLabel: ReactNode;

  /** Called when the page changes */
  onChange?: (value: number) => void;

  /** Label of the previous button */
  previousLabel: ReactNode;

  /** Number of pages */
  total: number;

  /** Current page */
  value: number;
};
