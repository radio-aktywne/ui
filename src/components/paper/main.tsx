"use client";

import {
  createPolymorphicComponent,
  getThemeColor,
  Paper as MantinePaper,
  useMantineTheme,
} from "@mantine/core";
import { clsx } from "clsx";

import type { BasePaperInput, PaperInput } from "./types";

import classes from "./styles.module.css";

/** Basic midground component for displaying content */
export const Paper = createPolymorphicComponent<"div", BasePaperInput>(
  function Paper({
    center = true,
    className,
    shadowColor,
    shadowSize = "md",
    style,
    ...input
  }: PaperInput) {
    const theme = useMantineTheme();

    return (
      <MantinePaper
        className={clsx(center && classes.center, className)}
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
