import type {
  TextProps as MantineTextProps,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType, ReactNode } from "react";

export type BasePlayerTitleInput = Omit<MantineTextProps, "children"> & {
  /** Content of the title */
  children?: ReactNode;
};

export type PlayerTitleInput<C extends ElementType = "p"> =
  PolymorphicComponentProps<C, BasePlayerTitleInput>;
