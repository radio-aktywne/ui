"use client";

import { Box as MantineBox } from "@mantine/core";
import clsx from "clsx";

import type { PlayerIndicatorInput } from "./types";

import classes from "./styles.module.css";

/** Indicator of what is playing */
export function PlayerIndicator({
  className,
  disabled = false,
  mod,
  ...input
}: PlayerIndicatorInput) {
  return (
    <MantineBox
      className={clsx(classes.root, className)}
      mod={[{ disabled: disabled }, mod]}
      {...input}
    />
  );
}
