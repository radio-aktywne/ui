"use client";

import {
  getThemeColor,
  ColorSwatch as MantineColorSwatch,
  Group as MantineGroup,
  Title as MantineTitle,
  useMantineTheme,
} from "@mantine/core";

import type { SectionHeadingInput } from "./types";

/** Heading of a section, marked with a color */
export function SectionHeading({
  actions,
  color,
  title,
  ...input
}: SectionHeadingInput) {
  const theme = useMantineTheme();

  return (
    <MantineGroup justify="space-between" wrap="nowrap" {...input}>
      <MantineGroup gap="md" wrap="nowrap">
        <MantineColorSwatch
          color={getThemeColor(color, theme)}
          size="var(--mantine-spacing-lg)"
        />
        <MantineTitle lineClamp={1} order={2}>
          {title}
        </MantineTitle>
      </MantineGroup>
      {actions && (
        <MantineGroup gap="md" wrap="nowrap">
          {actions}
        </MantineGroup>
      )}
    </MantineGroup>
  );
}
