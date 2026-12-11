import type {
  BoxProps,
  MantineThemeOverride,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType, ReactNode } from "react";

export type Variables = {
  [name: string]: string;
};

export type BaseThemeInput = Omit<BoxProps, "children"> & {
  /** Content using the theme */
  children?: ReactNode;

  /** Theme of the content */
  theme: MantineThemeOverride;
};

export type ThemeInput<C extends ElementType = "div"> =
  PolymorphicComponentProps<C, BaseThemeInput>;
