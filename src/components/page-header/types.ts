import type { GroupProps } from "@mantine/core";
import type { ReactNode } from "react";

export type PageHeaderInput = Omit<GroupProps, "children" | "title"> & {
  /** Actions of the page */
  actions?: ReactNode;

  /** Description of the page */
  description?: ReactNode;

  /** Title of the page */
  title: ReactNode;
};
