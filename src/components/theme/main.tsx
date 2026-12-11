"use client";

import {
  Box as MantineBox,
  MantineThemeProvider,
  mergeMantineTheme,
  useMantineTheme,
} from "@mantine/core";
import { useMemo } from "react";

import type { ThemeInput } from "./types";

import { getVariables } from "./utils";

/** Content with its own theme */
export function Theme({ children, theme }: ThemeInput) {
  const parent = useMantineTheme();

  const variables = useMemo(
    () => getVariables(parent, mergeMantineTheme(parent, theme)),
    [parent, theme],
  );

  return (
    <MantineThemeProvider theme={theme}>
      <MantineBox display="contents" style={variables}>
        {children}
      </MantineBox>
    </MantineThemeProvider>
  );
}
