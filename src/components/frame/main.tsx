"use client";

import {
  AppShell as MantineAppShell,
  Group as MantineGroup,
} from "@mantine/core";

import type { FrameInput } from "./types";

import { Brand } from "../brand";
import classes from "./styles.module.css";

/** Frame of an app */
export function Frame({
  brand = <Brand href="/" />,
  children,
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
      <MantineAppShell.Main>{children}</MantineAppShell.Main>
    </MantineAppShell>
  );
}
