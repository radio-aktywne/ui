"use client";

import { Box as MantineBox } from "@mantine/core";
import clsx from "clsx";

import type { PlayerKickerInput } from "./types";

import classes from "./styles.module.css";

/** Label above the title */
export function PlayerKicker({ className, ...input }: PlayerKickerInput) {
  return <MantineBox className={clsx(classes.root, className)} {...input} />;
}
