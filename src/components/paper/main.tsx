"use client";

import {
  createPolymorphicComponent,
  getThemeColor,
  Paper as MantinePaper,
  useMantineTheme,
} from "@mantine/core";

import type { BasePaperInput, PaperInput } from "./types";

/** Panel for displaying content */
export const Paper = createPolymorphicComponent<"div", BasePaperInput>(
  function Paper({
    shadowColor,
    shadowSize = "md",
    style,
    ...input
  }: PaperInput) {
    const theme = useMantineTheme();

    return (
      <MantinePaper
        shadow={shadowSize}
        style={{
          "--mantine-color-shadow": getThemeColor(shadowColor, theme),
          ...Object.fromEntries(
            Object.entries(theme.shadows).map(([key, value]) => [
              `--mantine-shadow-${key}`,
              value,
            ]),
          ),
          ...style,
        }}
        {...input}
      />
    );
  },
);
