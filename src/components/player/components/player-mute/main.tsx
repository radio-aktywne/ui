"use client";

import {
  createPolymorphicComponent,
  ActionIcon as MantineActionIcon,
} from "@mantine/core";
import clsx from "clsx";
import { TbVolume, TbVolumeOff } from "react-icons/tb";

import type { BasePlayerMuteInput, PlayerMuteInput } from "./types";

import classes from "./styles.module.css";

/** Button muting and unmuting the sound */
export const PlayerMute = createPolymorphicComponent<
  "button",
  BasePlayerMuteInput
>(function PlayerMute({ className, muted = false, ...input }: PlayerMuteInput) {
  return (
    <MantineActionIcon
      className={clsx(classes.root, className)}
      color="var(--mantine-color-text)"
      {...input}
    >
      {muted ? <TbVolumeOff /> : <TbVolume />}
    </MantineActionIcon>
  );
});
