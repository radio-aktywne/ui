"use client";

import {
  AppShell as MantineAppShell,
  Box as MantineBox,
  Group as MantineGroup,
} from "@mantine/core";

import type { FrameInput } from "./types";

import { Brand } from "../brand";
import classes from "./styles.module.css";

/** Frame of an app */
export function Frame({
  brand = <Brand href="/" />,
  children,
  dock,
  footer,
  navigation,
  ...input
}: FrameInput) {
  return (
    <MantineAppShell {...input}>
      <MantineAppShell.Header>
        {brand}
        <MantineGroup
          align="stretch"
          className={classes.navigation}
          gap="xl"
          wrap="nowrap"
        >
          {navigation}
        </MantineGroup>
      </MantineAppShell.Header>
      <MantineAppShell.Main className={classes.main}>
        {children}
        {footer !== undefined && (
          <MantineBox className={classes.footer} component="footer">
            {footer}
          </MantineBox>
        )}
        {dock !== undefined && (
          <MantineBox className={classes.dock}>{dock}</MantineBox>
        )}
      </MantineAppShell.Main>
    </MantineAppShell>
  );
}
