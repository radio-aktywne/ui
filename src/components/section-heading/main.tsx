"use client";

import {
  ColorSwatch as MantineColorSwatch,
  Group as MantineGroup,
  Title as MantineTitle,
  useMantineTheme,
} from "@mantine/core";

import type { SectionHeadingInput } from "./types";

import { Theme } from "../theme";

/** Heading of a section, marked with a color */
export function SectionHeading({
  actions,
  color,
  title,
  ...input
}: SectionHeadingInput) {
  const theme = useMantineTheme();

  return (
    <Theme
      component={MantineGroup}
      justify="space-between"
      theme={{ primaryColor: color ?? theme.primaryColor }}
      wrap="nowrap"
      {...input}
    >
      <MantineGroup gap="md" wrap="nowrap">
        <MantineColorSwatch
          color="var(--mantine-primary-color-filled)"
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
    </Theme>
  );
}
