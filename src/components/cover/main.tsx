"use client";

import { Box as MantineBox, useMantineTheme } from "@mantine/core";
import clsx from "clsx";

import type { CoverInput } from "./types";

import { Theme } from "../theme";
import classes from "./styles.module.css";

/** Frame with an offset shadow */
export function Cover({
  children,
  className,
  color,
  ratio = 1,
  shadowSize = "md",
  style,
  ...input
}: CoverInput) {
  const theme = useMantineTheme();

  const shadow = theme.shadows[shadowSize] ?? "";
  const [offset] = shadow.split(" ");

  const variables = {
    "--cover-offset": offset,
    "--cover-ratio": ratio,
  };

  return (
    <Theme
      className={clsx(classes.root, className)}
      style={[variables, style]}
      theme={{ primaryColor: color ?? theme.primaryColor }}
      {...input}
    >
      <MantineBox className={classes.frame} style={{ boxShadow: shadow }}>
        {children}
      </MantineBox>
    </Theme>
  );
}
