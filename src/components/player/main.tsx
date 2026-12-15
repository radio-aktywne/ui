"use client";

import { useMantineTheme } from "@mantine/core";
import clsx from "clsx";

import type { PlayerInput } from "./types";

import { Theme } from "../theme";
import { PlayerAction } from "./components/player-action";
import { PlayerCover } from "./components/player-cover";
import { PlayerIndicator } from "./components/player-indicator";
import { PlayerKicker } from "./components/player-kicker";
import { PlayerMute } from "./components/player-mute";
import { PlayerProgress } from "./components/player-progress";
import { PlayerTime } from "./components/player-time";
import { PlayerTitle } from "./components/player-title";
import { PlayerToggle } from "./components/player-toggle";
import { PlayerVolume } from "./components/player-volume";
import classes from "./styles.module.css";

/** Bar controlling playback */
export function Player({ children, className, color, ...input }: PlayerInput) {
  const theme = useMantineTheme();

  return (
    <Theme
      className={clsx(classes.root, className)}
      theme={{ primaryColor: color ?? theme.primaryColor }}
      {...input}
    >
      {children}
    </Theme>
  );
}

Player.Action = PlayerAction;
Player.Cover = PlayerCover;
Player.Indicator = PlayerIndicator;
Player.Kicker = PlayerKicker;
Player.Mute = PlayerMute;
Player.Progress = PlayerProgress;
Player.Time = PlayerTime;
Player.Title = PlayerTitle;
Player.Toggle = PlayerToggle;
Player.Volume = PlayerVolume;
