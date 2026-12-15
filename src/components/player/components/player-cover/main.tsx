"use client";

import { Box as MantineBox } from "@mantine/core";
import clsx from "clsx";

import type { PlayerCoverInput } from "./types";

import classes from "./styles.module.css";

/** Cover of what is playing */
export function PlayerCover({ className, ...input }: PlayerCoverInput) {
  return <MantineBox className={clsx(classes.root, className)} {...input} />;
}
