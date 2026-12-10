"use client";

import {
  getThemeColor,
  ColorSwatch as MantineColorSwatch,
  Group as MantineGroup,
  Text as MantineText,
  useMantineTheme,
} from "@mantine/core";

import type { KickerInput } from "./types";

/** Label above a title, marked with a color */
export function Kicker({ children, color, ...input }: KickerInput) {
  const theme = useMantineTheme();

  return (
    <MantineGroup gap="xs" wrap="nowrap" {...input}>
      <MantineColorSwatch color={getThemeColor(color, theme)} />
      <MantineText lineClamp={1} variant="meta">
        {children}
      </MantineText>
    </MantineGroup>
  );
}
