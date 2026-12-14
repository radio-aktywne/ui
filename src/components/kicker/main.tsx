"use client";

import {
  ColorSwatch as MantineColorSwatch,
  Group as MantineGroup,
  Text as MantineText,
  useMantineTheme,
} from "@mantine/core";

import type { KickerInput } from "./types";

import { Theme } from "../theme";

/** Label above a title, marked with a color */
export function Kicker({ children, color, ...input }: KickerInput) {
  const theme = useMantineTheme();

  return (
    <Theme
      component={MantineGroup}
      gap="xs"
      theme={{ primaryColor: color ?? theme.primaryColor }}
      wrap="nowrap"
      {...input}
    >
      <MantineColorSwatch color="var(--mantine-primary-color-filled)" />
      <MantineText lineClamp={1} variant="meta">
        {children}
      </MantineText>
    </Theme>
  );
}
