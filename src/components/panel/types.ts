import type { MantineColor, PolymorphicComponentProps } from "@mantine/core";
import type { ElementType, ReactNode } from "react";

import type { BasePaperInput } from "../paper/types";

export type BasePanelInput = Omit<
  BasePaperInput,
  "children" | "shadowColor" | "shadowSize" | "title"
> & {
  /** Actions of the panel */
  actions?: ReactNode;

  /** Content of the panel */
  children?: ReactNode;

  /** Color of the panel */
  color?: MantineColor;

  /** Footer of the panel */
  footer?: ReactNode;

  /** Title of the panel */
  title: ReactNode;

  /** Tools of the panel */
  tools?: ReactNode;
};

export type PanelInput<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, BasePanelInput>;
