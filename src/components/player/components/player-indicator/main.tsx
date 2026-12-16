"use client";

import { Box as MantineBox } from "@mantine/core";
import clsx from "clsx";

import type { PlayerIndicatorInput } from "./types";

import classes from "./styles.module.css";

/** Indicator of what is playing */
export function PlayerIndicator({ className, ...input }: PlayerIndicatorInput) {
  return <MantineBox className={clsx(classes.root, className)} {...input} />;
}
