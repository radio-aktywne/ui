"use client";

import {
  createPolymorphicComponent,
  Box as MantineBox,
  MantineThemeProvider,
  mergeMantineTheme,
  useMantineTheme,
} from "@mantine/core";
import { useMemo } from "react";

import type { BaseThemeInput, ThemeInput } from "./types";

import { getVariables } from "./utils";

/** Content with its own theme */
export const Theme = createPolymorphicComponent<"div", BaseThemeInput>(
  function Theme({ style, theme, ...input }: ThemeInput) {
    const parent = useMantineTheme();

    const variables = useMemo(
      () => getVariables(parent, mergeMantineTheme(parent, theme)),
      [parent, theme],
    );

    return (
      <MantineThemeProvider theme={theme}>
        <MantineBox style={[variables, style]} {...input} />
      </MantineThemeProvider>
    );
  },
);
