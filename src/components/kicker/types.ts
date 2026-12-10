import type { GroupProps, MantineColor } from "@mantine/core";
import type { ReactNode } from "react";

export type KickerInput = Omit<GroupProps, "children" | "color"> & {
  /** Content of the kicker */
  children: ReactNode;

  /** Color of the kicker */
  color?: MantineColor;
};
