"use client";

import {
  createPolymorphicComponent,
  ActionIcon as MantineActionIcon,
} from "@mantine/core";
import clsx from "clsx";
import { TbPlayerPauseFilled, TbPlayerPlayFilled } from "react-icons/tb";

import type { BasePlayerToggleInput, PlayerToggleInput } from "./types";

import classes from "./styles.module.css";

/** Button starting and pausing playback */
export const PlayerToggle = createPolymorphicComponent<
  "button",
  BasePlayerToggleInput
>(function PlayerToggle({
  className,
  playing = false,
  ...input
}: PlayerToggleInput) {
  return (
    <MantineActionIcon
      className={clsx(classes.root, className)}
      size="var(--player-controls-size)"
      variant="filled"
      {...input}
    >
      {playing ? <TbPlayerPauseFilled /> : <TbPlayerPlayFilled />}
    </MantineActionIcon>
  );
});
