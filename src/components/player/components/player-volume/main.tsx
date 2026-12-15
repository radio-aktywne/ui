"use client";

import { Slider as MantineSlider } from "@mantine/core";
import clsx from "clsx";

import type { PlayerVolumeInput } from "./types";

import classes from "./styles.module.css";

/** Slider changing the volume */
export function PlayerVolume({ className, ...input }: PlayerVolumeInput) {
  return (
    <MantineSlider
      className={clsx(classes.root, className)}
      color="var(--mantine-color-text)"
      size="sm"
      {...input}
    />
  );
}
