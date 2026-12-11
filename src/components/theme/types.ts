import type { MantineThemeOverride } from "@mantine/core";
import type { ReactNode } from "react";

export type Variables = {
  [name: string]: string;
};

export type ThemeInput = {
  /** Content using the theme */
  children?: ReactNode;

  /** Theme of the content */
  theme: MantineThemeOverride;
};
