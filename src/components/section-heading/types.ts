import type { GroupProps, MantineColor } from "@mantine/core";
import type { ReactNode } from "react";

export type SectionHeadingInput = Omit<GroupProps, "children" | "title"> & {
  /** Actions of the section */
  actions?: ReactNode;

  /** Color of the section */
  color?: MantineColor;

  /** Title of the section */
  title: ReactNode;
};
